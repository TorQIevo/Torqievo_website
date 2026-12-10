import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const IconArrow = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </svg>
);
export const IconPhone = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </svg>
);
export const IconMail = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
export const IconPin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.1-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const IconClock = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const IconMenu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);
export const IconClose = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconPlus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconSpark = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
  </svg>
);
export const IconWhatsApp = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 20.5l1.3-4.3A8.6 8.6 0 1112 20.6a8.6 8.6 0 01-4.2-1.1z" />
    <path d="M9 8.2c.2-.4.5-.5.8-.5h.5l.9 2.1-.7.9a5.6 5.6 0 002.8 2.8l.9-.7 2.1.9v.5c0 .3-.1.6-.5.8a2.7 2.7 0 01-2.3.4A7.4 7.4 0 018.6 10.5 2.7 2.7 0 019 8.2z" strokeWidth={1.3} />
  </svg>
);

/* Service icons */
export const IconProfile = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="3.5" width="18" height="17" rx="2.5" />
    <path d="M3 8h18" />
    <circle cx="8.5" cy="13" r="2" />
    <path d="M13 12h5M13 15h3.5M6 17.5h5" />
  </svg>
);
export const IconWebApp = (p: P) => (
  <svg {...base(p)}>
    <rect x="2.5" y="4" width="19" height="13" rx="2" />
    <path d="M8 21h8M12 17v4M7 13l2.5-2.5L12 13l5-5" />
  </svg>
);
export const IconMobile = (p: P) => (
  <svg {...base(p)}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M10.5 5.5h3M11 18.5h2" />
  </svg>
);
export const IconSoftware = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
  </svg>
);

/* Social icons (filled) */
const fill = (p: P) => ({ width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...p });
export const IconInstagram = (p: P) => (
  <svg {...fill(p)}>
    <path d="M12 7.3A4.7 4.7 0 1012 16.7 4.7 4.7 0 0012 7.3zm0 7.7a3 3 0 110-6 3 3 0 010 6zm6-7.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0zM21.9 8.1a6.3 6.3 0 00-1.7-4.4A6.4 6.4 0 0015.8 2c-1.7-.1-6.9-.1-8.6 0a6.4 6.4 0 00-4.4 1.7A6.3 6.3 0 002 8.1c-.1 1.7-.1 6.9 0 8.6a6.3 6.3 0 001.7 4.4A6.4 6.4 0 008.1 22c1.7.1 6.9.1 8.6 0a6.3 6.3 0 004.4-1.7 6.4 6.4 0 001.7-4.4c.1-1.7.1-6.9 0-8.6zM19.7 18.6a3.5 3.5 0 01-2 2c-1.4.6-4.6.4-6.1.4s-4.7.1-6.1-.4a3.5 3.5 0 01-2-2c-.6-1.4-.4-4.6-.4-6.1s-.1-4.7.4-6.1a3.5 3.5 0 012-2c1.4-.6 4.6-.4 6.1-.4s4.7-.1 6.1.4a3.5 3.5 0 012 2c.6 1.4.4 4.6.4 6.1s.2 4.7-.4 6.1z" />
  </svg>
);
export const IconFacebook = (p: P) => (
  <svg {...fill(p)}>
    <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
  </svg>
);
export const IconLinkedIn = (p: P) => (
  <svg {...fill(p)}>
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9h3zM6.5 7.7a1.7 1.7 0 111.7-1.7 1.7 1.7 0 01-1.7 1.7zM19 19h-3v-4.9c0-1.2 0-2.7-1.6-2.7S12.5 12.7 12.5 14V19h-3V9h2.9v1.4a3.2 3.2 0 012.8-1.6c3 0 3.6 2 3.6 4.6z" />
  </svg>
);
export const IconYouTube = (p: P) => (
  <svg {...fill(p)}>
    <path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.8 15V9l5.8 3z" />
  </svg>
);
export const IconXSocial = (p: P) => (
  <svg {...fill(p)}>
    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
  </svg>
);
