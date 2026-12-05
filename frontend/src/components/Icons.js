import React from "react";

const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

export const CameraIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 8h2.6L8 5.5h8L17.4 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export const RingsIcon = (p) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="14" r="4.2" />
    <circle cx="15" cy="14" r="4.2" />
    <path d="M9 9.8 11 5h2l2 4.8" />
  </svg>
);

export const CakeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 20v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
    <path d="M4 20h16" />
    <path d="M8 12V9M12 12V9M16 12V9" />
    <path d="M12 5.5c.9 0 1.4-.7 1.4-1.4S12.4 2.5 12 2c-.4.5-1.4.8-1.4 2.1S11.1 5.5 12 5.5Z" />
  </svg>
);

export const AlbumIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="3.5" width="16" height="17" rx="1.4" />
    <path d="M8 3.5v17M8 8h8M8 12h8M8 16h5" />
  </svg>
);

export const FilmIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.4" />
    <path d="M7 5v14M17 5v14M3 9.5h4M17 9.5h4M3 14.5h4M17 14.5h4" />
  </svg>
);

export const PortraitIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="5" y="3.5" width="14" height="17" rx="1.4" />
    <circle cx="12" cy="10" r="2.6" />
    <path d="M7.5 17c1-2.4 2.7-3.4 4.5-3.4s3.5 1 4.5 3.4" />
  </svg>
);

export const MailIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.4" />
    <path d="m4 6.5 8 6 8-6" />
  </svg>
);

export const QuoteIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M7 9c-1.8 0-3 1.3-3 3.2 0 2 1.4 3.5 3.3 3.5.4 2.2-1 3.8-3 4.3v1.6c3.4-.4 5.7-2.8 5.7-6.3V12c0-1.8-1.2-3-3-3Z" />
    <path d="M16.6 9c-1.8 0-3 1.3-3 3.2 0 2 1.4 3.5 3.3 3.5.4 2.2-1 3.8-3 4.3v1.6c3.4-.4 5.7-2.8 5.7-6.3V12c0-1.8-1.2-3-3-3Z" />
  </svg>
);

export const SparkIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
  </svg>
);
