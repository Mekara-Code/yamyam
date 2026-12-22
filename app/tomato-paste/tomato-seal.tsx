export function TomatoSeal() {
  return (
    <svg viewBox="0 0 150 150" fill="none" stroke="currentColor" aria-hidden="true">
      <defs>
        <path id="seal-top" d="M 21 75 A 54 54 0 0 1 129 75" />
        <path id="seal-bottom" d="M 11 75 A 64 64 0 0 0 139 75" />
      </defs>
      <circle cx="75" cy="75" r="71" strokeWidth="2.5" />
      <circle cx="75" cy="75" r="67.5" strokeWidth="1" />
      <circle cx="75" cy="75" r="48.5" strokeWidth="1.6" />
      <g stroke="none" fill="currentColor" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="13" letterSpacing="2">
        <text><textPath href="#seal-top" startOffset="50%" textAnchor="middle">YAM YAM</textPath></text>
        <text><textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">TOMATO PASTE</textPath></text>
        <path d="m17 65 2 6 6 .4-5 4 1.7 6-5-3.6-5 3.6 1.5-6-4.5-4 6-.4zM133 65l2 6 6 .4-5 4 1.7 6-5-3.6-5 3.6 1.5-6-4.5-4 6-.4z" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5">
        <path d="M65 56C52 49 37 61 37 79c0 16 13 30 32 30 6 2 18 0 24-3 14-3 23-19 20-33-2-14-17-23-29-18" />
        <path d="M74 57Q68 48 75 37l5 2Q73 49 79 56L98 48 86 59Q101 60 106 69L83 64 79 78 73 65Q64 71 49 69L67 60 55 47Z" fill="currentColor" />
        <path d="M48 76q-5 8 2 17M53 75l-2 4M86 72q1 23-6 29M66 75q-7 15 2 25" strokeWidth="1.7" />
        <path d="M105 72q7 18-9 28M101 76q3 12-9 24M97 83q-1 9-9 17M57 87q-2 10 7 16M72 103l5 1" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
