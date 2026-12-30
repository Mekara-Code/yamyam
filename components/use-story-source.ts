import { useLayoutEffect, useState } from "react";

export const portraitQuery = "(max-width: 1024px) and (orientation: portrait)";
export const desktopVideo = "/videos/yamyam-scroll-desktop";
export const portraitVideo = "/videos/yamyam-scroll-portrait";

type StoryMedia = { base: string; motion: boolean; portrait: boolean; frames: boolean };

export function useStorySource() {
  const [source, setSource] = useState<StoryMedia | null>(null);
  useLayoutEffect(() => {
    const portrait = window.matchMedia(portraitQuery);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    function selectSource() {
      setSource({
        base: portrait.matches ? portraitVideo : desktopVideo,
        portrait: portrait.matches,
        motion: motion.matches,
        frames: portrait.matches && motion.matches && typeof Image.prototype.decode === "function",
      });
    }
    selectSource();
    portrait.addEventListener("change", selectSource);
    motion.addEventListener("change", selectSource);
    return () => {
      portrait.removeEventListener("change", selectSource);
      motion.removeEventListener("change", selectSource);
    };
  }, []);
  return source;
}
