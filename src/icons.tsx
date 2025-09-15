import React from "react";

type P = { size?: number; className?: string };
const S = 28;

const Svg = ({ children, size = S, className }: React.PropsWithChildren<P>) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {children}
  </svg>
);

const stroke = { stroke: "#334155", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const accent = "#facc15"; // amarillo suave

export const IconRowHouse = (p: P) => (
  <Svg {...p}>
    <path d="M6 22 L24 10 L42 22" {...stroke} />
    <path d="M10 22 v14 h10 v-10 h8 v10 h10 v-14" {...stroke} />
    <rect x="14" y="30" width="4" height="6" fill={accent} />
    <rect x="30" y="26" width="4" height="4" fill={accent} />
  </Svg>
);

export const IconSemiDetached = (p: P) => (
  <Svg {...p}>
    <path d="M6 22 L24 10 L42 22" {...stroke} />
    <path d="M24 22 v14" {...stroke} />
    <path d="M10 22 v14 h12 v-14" {...stroke} />
    <path d="M26 22 v14 h12 v-14" {...stroke} />
    <rect x="14" y="30" width="4" height="6" fill={accent} />
    <rect x="30" y="30" width="4" height="6" fill={accent} />
  </Svg>
);

export const IconSingleFamily = (p: P) => (
  <Svg {...p}>
    <path d="M10 24 L24 14 L38 24" {...stroke} />
    <path d="M14 24 v12 h20 v-12" {...stroke} />
    <rect x="22" y="26" width="4" height="6" fill={accent} />
  </Svg>
);

export const IconCommercial = (p: P) => (
  <Svg {...p}>
    <rect x="12" y="18" width="24" height="18" {...stroke} />
    <rect x="16" y="22" width="4" height="4" fill={accent} />
    <rect x="24" y="22" width="4" height="4" fill={accent} />
    <rect x="32" y="22" width="4" height="4" fill={accent} />
    <rect x="22" y="30" width="6" height="6" {...stroke} />
  </Svg>
);

export const IconMultiFamily = (p: P) => (
  <Svg {...p}>
    <rect x="12" y="16" width="24" height="20" {...stroke} />
    <rect x="16" y="20" width="4" height="4" fill={accent} />
    <rect x="24" y="20" width="4" height="4" fill={accent} />
    <rect x="32" y="20" width="4" height="4" fill={accent} />
    <rect x="16" y="28" width="4" height="4" fill={accent} />
    <rect x="24" y="28" width="4" height="4" fill={accent} />
    <rect x="32" y="28" width="4" height="4" fill={accent} />
  </Svg>
);

export const IconOther = (p: P) => (
  <Svg {...p}>
    <path d="M16 20 q2 -6 8 -6 q6 0 8 6" {...stroke} />
    <text x="18" y="34" fill={accent} fontSize="14">???</text>
  </Svg>
);

// Roofs
export const IconGabledRoof = (p: P) => (
  <Svg {...p}>
    <path d="M10 26 L24 16 L38 26" {...stroke} />
    <rect x="14" y="26" width="20" height="12" {...stroke} />
  </Svg>
);

export const IconFlatRoof = (p: P) => (
  <Svg {...p}>
    <path d="M12 20 H36" {...stroke} />
    <rect x="14" y="20" width="20" height="18" {...stroke} />
  </Svg>
);

export const IconMonoPitchRoof = (p: P) => (
  <Svg {...p}>
    <path d="M10 24 L38 18" {...stroke} />
    <rect x="12" y="24" width="24" height="12" {...stroke} />
  </Svg>
);
