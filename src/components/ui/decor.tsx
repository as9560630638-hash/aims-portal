import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties; color?: string };

/* ══════════════════════════════════════════════════════════════
   ORGANIC BLOBS — four unique silhouettes (viewBox centered on 0)
══════════════════════════════════════════════════════════════ */

export function Blob1({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="-100 -100 200 200" className={className}
      style={{ fill: color, pointerEvents: "none", overflow: "visible", ...style }} aria-hidden="true">
      <path d="M42.7,-61.4C55.5,-54.4,66.3,-42.4,70.9,-28.3C75.5,-14.2,73.9,2.1,68.4,16.7C63,31.3,53.7,44.1,42.1,53.4C30.6,62.7,16.7,68.5,0.4,68.1C-16,67.7,-32,61.1,-44.6,51.5C-57.2,41.9,-66.4,29.4,-70.4,15C-74.4,0.6,-73.1,-15.7,-65.9,-28.9C-58.7,-42.1,-45.5,-52.1,-31.7,-58.8C-17.9,-65.5,-3.4,-68.9,8.9,-67.4C21.2,-65.9,29.9,-68.5,42.7,-61.4Z"/>
    </svg>
  );
}

export function Blob2({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="-100 -100 200 200" className={className}
      style={{ fill: color, pointerEvents: "none", overflow: "visible", ...style }} aria-hidden="true">
      <path d="M39.8,-64.3C52.9,-57.9,66.4,-50.1,72.8,-38.3C79.2,-26.5,78.6,-10.8,75.7,3.7C72.9,18.2,67.9,31.4,59.2,41.3C50.5,51.1,38.2,57.5,25.3,62.7C12.4,67.9,-1.1,71.9,-14.8,70.2C-28.6,68.5,-42.6,61.1,-54.3,51.2C-66,41.3,-75.3,29,-77,15.3C-78.7,1.5,-72.8,-13.6,-64.5,-25.1C-56.2,-36.6,-45.6,-44.4,-34.3,-52C-22.9,-59.6,-11.4,-67,1.1,-68.8C13.7,-70.5,27.3,-66.7,39.8,-64.3Z"/>
    </svg>
  );
}

export function Blob3({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="-100 -100 200 200" className={className}
      style={{ fill: color, pointerEvents: "none", overflow: "visible", ...style }} aria-hidden="true">
      <path d="M44.3,-67.8C56.3,-58.5,63.7,-43,69.5,-27.4C75.3,-11.8,79.4,3.9,76.8,19.3C74.2,34.8,64.9,49.9,51.8,58.1C38.6,66.3,21.6,67.4,4.6,61.6C-12.4,55.7,-29.4,42.8,-44.6,28.2C-59.8,13.6,-73.2,-2.8,-74.5,-19.5C-75.8,-36.3,-65,-53.5,-50.3,-62.8C-35.6,-72.1,-17,-73.5,-0.4,-72.9C16.2,-72.3,32.3,-77.1,44.3,-67.8Z"/>
    </svg>
  );
}

export function Blob4({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="-100 -100 200 200" className={className}
      style={{ fill: color, pointerEvents: "none", overflow: "visible", ...style }} aria-hidden="true">
      <path d="M31.5,-54.2C40.3,-48.3,46.4,-39.1,52.6,-29.5C58.8,-19.9,65.1,-9.9,66.3,0.7C67.5,11.4,63.6,22.7,56.7,31.5C49.9,40.2,40.1,46.4,29.9,52.3C19.8,58.3,9.9,64.1,-1.6,66.8C-13,69.5,-26,69,-36.4,63.1C-46.8,57.2,-54.6,45.9,-61.3,33.9C-68,22,-73.6,9.4,-74,-3.4C-74.4,-16.3,-69.6,-29.3,-61.5,-39.4C-53.5,-49.5,-42.2,-56.5,-30.7,-61.6C-19.2,-66.7,-9.6,-69.8,0.6,-70.8C10.7,-71.7,22.6,-61.1,31.5,-54.2Z"/>
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════
   HAND-DRAWN ACCENTS — add personality to copy
══════════════════════════════════════════════════════════════ */

export function Sparkle({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className}
      style={{ fill: color, pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M12 2 L13.2 9.4 L20.5 11 L13.2 12.6 L12 20 L10.8 12.6 L3.5 11 L10.8 9.4 Z"/>
    </svg>
  );
}

export function Squiggle({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 120 14" className={className}
      style={{ stroke: color, fill: "none", strokeWidth: 3, strokeLinecap: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M2 7 Q 12 1, 24 7 T 48 7 T 72 7 T 96 7 T 118 7"/>
    </svg>
  );
}

export function HandCircle({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 220 90" className={className}
      style={{ stroke: color, fill: "none", strokeWidth: 3.5, strokeLinecap: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M 18 48 C 20 14, 70 10, 110 12 C 160 14, 206 18, 203 48 C 200 78, 150 83, 108 82 C 60 80, 15 78, 18 48 Z"/>
    </svg>
  );
}

export function DotTrail({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 120 12" className={className}
      style={{ fill: color, pointerEvents: "none", ...style }} aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={6 + i * 15} cy={6} r={2.5}/>
      ))}
    </svg>
  );
}

export function Zigzag({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 80 20" className={className}
      style={{ stroke: color, fill: "none", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M 2 10 L 12 4 L 22 16 L 32 4 L 42 16 L 52 4 L 62 16 L 72 10"/>
    </svg>
  );
}

export function PlusMark({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className}
      style={{ stroke: color, fill: "none", strokeWidth: 3, strokeLinecap: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M 12 4 L 12 20 M 4 12 L 20 12"/>
    </svg>
  );
}

export function CurvedArrow({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 100 60" className={className}
      style={{ stroke: color, fill: "none", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M 5 8 C 30 6, 55 20, 72 42 Q 78 50, 88 50"/>
      <path d="M 78 42 L 90 50 L 80 60"/>
    </svg>
  );
}

export function Underline({ className, style, color = "currentColor" }: P) {
  return (
    <svg viewBox="0 0 200 16" className={className} preserveAspectRatio="none"
      style={{ stroke: color, fill: "none", strokeWidth: 5, strokeLinecap: "round", pointerEvents: "none", ...style }} aria-hidden="true">
      <path d="M 4 10 Q 50 2, 100 8 T 196 10"/>
    </svg>
  );
}
