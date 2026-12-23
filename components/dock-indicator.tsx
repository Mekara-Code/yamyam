import { motion, useReducedMotion, useSpring, useTransform, type MotionStyle } from "framer-motion";
import { useEffect } from "react";

const icons = {
  story: (
    <path d="M5 15 18 3l13 12m-23-2v14q0 2 2 2h5v-7q0-2 2-2h2q2 0 2 2v7h5q2 0 2-2V13" />
  ),
  product: (
    <>
      <ellipse cx="18" cy="5.5" rx="12" ry="3" />
      <path d="M6 5.5v21C6 31 30 31 30 26.5v-21" />
      <path strokeWidth="1.55" d="M18 15c-8-1-8 10 0 10s8-11 0-10Zm0-2.8v3l-2.6-1.6 4.5 3.2m.7-3.2-4.5 3.2" />
    </>
  ),
  journal: (
    <path d="M18 7C13 3 6 3 1.8 6.5V27c4-3 11-3 16.2.5C23 24 30 24 34.2 27V6.5C30 3 23 3 18 7v20.5M24 4.5V14l3-2.6 3 2.6V4.5" />
  ),
  company: (
    <>
      <circle cx="23" cy="9" r="5" />
      <circle cx="9.5" cy="12" r="4" />
      <path d="M13 26a10 10 0 0 1 20 0q0 2-2 2H15q-2 0-2-2ZM9.5 27H4q-2 0-2-2a8 8 0 0 1 11-6.5" />
    </>
  ),
};

export type Section = keyof typeof icons;

export function DockIcon({ section }: { section: Section }) {
  return (
    <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.95"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[section]}
    </svg>
  );
}

// The four RTL columns are centred at 300, 220, 140 and 60 in the 360-unit viewBox.
function glassOutline(x: number) {
  // Let the shoulders blend into the rounded ends, even during spring overshoot.
  const left = Math.max(23, x - 40);
  const right = Math.min(337, x + 40);
  return `M1 33 C1 15 15 1 ${Math.min(33, left)} 1 H${left}
    C${left + 10} 1 ${x - 23} -15.5 ${x} -15.5
    S${right - 10} 1 ${right} 1 H${Math.max(327, right)}
    C345 1 359 15 359 33 a32 32 0 0 1 -32 32 H33 a32 32 0 0 1 -32 -32 Z`;
}

// The same spring moves along the RTL row or down the desktop column.
const trackOffset = (x: number) => `${(x - 180) / 3.6}%`;

export function DockIndicator({ section, index }: { section: Section; index: number }) {
  const target = 300 - index * 80;
  const reducedMotion = useReducedMotion();
  const center = useSpring(target, { stiffness: 420, damping: 29, mass: 1 });
  const outline = useTransform(center, glassOutline);
  const offset = useTransform(center, trackOffset);

  useEffect(() => {
    if (reducedMotion) center.jump(target);
    else center.set(target);
  }, [center, reducedMotion, target]);

  return (
    <>
      <svg className="dock-glass" viewBox="0 -17 360 83" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="dock-pearl" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fff8f1" stopOpacity=".96" />
            <stop offset=".54" stopColor="#fff4e9" stopOpacity=".75" />
            <stop offset=".89" stopColor="#fff7ef" stopOpacity=".81" />
            <stop offset=".97" stopColor="#ffe7ce" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        <motion.path d={outline} fill="url(#dock-pearl)" stroke="#fff" strokeWidth="1" />
      </svg>
      <motion.span className="dock-track" style={{ "--dock-offset": offset } as MotionStyle} aria-hidden="true">
        <span className="dock-tomato">
          <DockIcon key={section} section={section} />
        </span>
      </motion.span>
    </>
  );
}
