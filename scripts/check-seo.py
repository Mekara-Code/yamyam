"""Audit the static export. Run after npm run build, with Python 3.10+."""
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import struct
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

BASE = "https://www.yamyamgroup.com"
OUT = Path(__file__).resolve().parents[1] / "out"
BRAND = "یام یام"
LOGO = "/images/yamyam-logo.png"
INSTAGRAM = "https://www.instagram.com/yamyamgroups/"


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.data = []
        self.title = self.heading = ""
        self.in_title = self.in_schema = self.in_heading = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, name, attrs):
        values = dict(attrs)
        self.tags.append((name, values))
        if name == "title":
            self.in_title = True
        if name == "h1":
            self.in_heading = True
        if name == "script" and values.get("type") == "application/ld+json":
            self.in_schema = True

    def handle_endtag(self, name):
        if name == "title":
            self.in_title = False
        if name == "h1":
            self.in_heading = False
        if name == "script":
            self.in_schema = False

    def handle_data(self, text):
        if self.in_title:
            self.title += text
        if self.in_heading:
            self.heading += text
        if self.in_schema:
            obj = json.loads(text)
            self.data.extend(obj.get("@graph", [obj]))

    def find(self, tag, **attrs):
        return [v for k, v in self.tags if k == tag and all(v.get(a) == b for a,b in attrs.items())]


def check_brand(docs):
    home = docs[BASE + "/"]
    assert home.title.startswith(BRAND) and BRAND in home.heading
    assert BRAND in home.find("meta", name="description")[0]["content"]
    website, = [node for node in home.data if node["@type"] == "WebSite"]
    org, = [node for node in home.data if node["@type"] == "Organization"]
    assert website["publisher"]["@id"] == org["@id"]
    for node in (website, org, org["brand"]):
        assert node["name"] == BRAND and node["url"] == BASE + "/"
        assert {"Yam Yam", "یام‌یام"} <= set(node["alternateName"])
    assert org["logo"]["url"] == BASE + LOGO and INSTAGRAM in org["sameAs"]
    ico = (OUT / "favicon.ico").read_bytes()
    reserved, kind, count = struct.unpack_from("<HHH", ico)
    assert (reserved, kind) == (0, 1)
    assert {16, 32, 48, 96} <= {ico[6 + 16*i] for i in range(count)}
    for path, size in [(LOGO, 300), ("/apple-icon.png", 180)]:
        header = (OUT / path[1:]).read_bytes()[:24]
        assert header.startswith(b"\x89PNG") and struct.unpack(">II", header[16:24]) == (size, size)
    for url, page in docs.items():
        icons = {urlsplit(t["href"]).path for t in page.find("link", rel="icon")}
        assert icons == {"/favicon.ico", LOGO}, (url, icons)
        assert page.find("link", rel="apple-touch-icon", href="/apple-icon.png"), url
        assert page.find("a", href=INSTAGRAM), url
        if page.find("html")[0]["lang"] == "fa":
            assert page.find("meta", property="og:site_name", content=BRAND), url
            assert page.find("img", src=LOGO, alt=BRAND), url
        for node in page.data:
            if node["@type"] == "Product":
                assert node["brand"]["@id"] == org["brand"]["@id"], url


def check():
    sitemap = ET.parse(OUT / "sitemap.xml").getroot()
    urls = {node.findtext("{*}loc"): {
        alt.get("hreflang"): alt.get("href") for alt in node.findall("{*}link")
    } for node in sitemap}
    assert len(urls) == len(sitemap) and BASE + "/" in urls
    assert BASE + "/sitemap.xml" in (OUT / "robots.txt").read_text()
    docs = {url: Document(OUT / urlsplit(url).path.strip("/") / "index.html") for url in urls}
    check_brand(docs)
    links = {url: set() for url in urls}
    types = Counter()
    for url, page in docs.items():
        assert url.startswith(BASE + "/") and url.endswith("/"), url
        assert page.title.strip() and len(page.find("h1")) == 1, url
        assert page.find("meta", name="description")[0]["content"].strip(), url
        assert all("noindex" not in tag["content"] for tag in page.find("meta", name="robots")), url
        assert [x["href"] for x in page.find("link", rel="canonical")] == [url], url
        assert page.find("meta", property="og:url")[0]["content"] == url, url
        language = page.find("html")[0]["lang"]
        assert page.find("html")[0]["dir"] == ("rtl" if language in ["fa", "ar"] else "ltr"), url
        alternates = {a["hreflang"]: a["href"] for a in page.find("link", rel="alternate") if "hreflang" in a}
        assert alternates == urls[url], url
        if not url.startswith(BASE + "/blog/") or url == BASE + "/blog/":
            assert set(alternates) == {"en","ru","fa","ar","x-default"}, url
            assert alternates[language] == url and all(urls[x] == alternates for x in alternates.values()), url
        assert page.data, url
        types.update(item["@type"] for item in page.data)
        for tag in page.find("a"):
            target = urlsplit(urljoin(url, tag["href"]))
            if target.hostname != urlsplit(BASE).hostname:
                continue
            path = BASE + target.path
            assert path in docs, (url, path)
            links[url].add(path)
            if target.fragment:
                assert any(v.get("id") == target.fragment for _,v in docs[path].tags), (url, target)
        for image in page.find("img"):
            assert "alt" in image, url
            assert (OUT / urlsplit(image["src"]).path.lstrip("/")).is_file(), (url, image["src"])
    assert len({doc.title for doc in docs.values()}) == len(docs), "Duplicate titles"
    assert len({doc.find("meta", name="description")[0]["content"] for doc in docs.values()}) == len(docs), "Duplicate descriptions"
    reached = set()
    queue = [BASE + "/"]
    while queue:
        page = queue.pop()
        if page not in reached:
            reached.add(page)
            queue.extend(links[page] - reached)
    assert reached == set(docs), set(docs) - reached
    assert types["Recipe"] >= 2 and types["Product"] >= 8 and types["VideoObject"] >= 1, types
    print(len(docs), "reachable URLs,", sum(map(len, links.values())), "internal paths,", dict(types))


if __name__ == "__main__":
    check()
