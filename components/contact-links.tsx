import { Mail, Phone } from "lucide-react";
import { email, instagram, instagramHandle, phone } from "@/lib/contact";
import { labels, type Lang } from "@/lib/routes";

export function ContactLinks({ lang }: { lang: Lang }) {
  return (
    <address>
      <a href={`tel:${phone}`}><Phone size={18} aria-hidden="true" /><bdi dir="ltr">{phone}</bdi></a>
      <a href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /><bdi dir="ltr">{email}</bdi></a>
      <a href={instagram} rel="me" aria-label={`${labels[lang].brand} · Instagram @${instagramHandle}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <bdi dir="ltr">@{instagramHandle}</bdi>
      </a>
    </address>
  );
}
