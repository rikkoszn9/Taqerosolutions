import type { CSSProperties, ReactNode } from "react";
import type { ServiceIcon } from "@/lib/content";

const V = "#2f5bff";
const I = "#b7a2ff";
const D = "#262a36";

/** Small animated pictures. Each ends in a complete, readable still. */
export function ServiceArt({ name }: { name: ServiceIcon }) {
  return (
    <svg viewBox="0 0 240 150" className="art h-auto w-full" fill="none" aria-hidden="true">
      {art[name]}
    </svg>
  );
}

const check = (x: number, y: number, stroke = "#fff") => (
  <path d={`m${x - 5} ${y}l4 4 7-8`} stroke={stroke} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
);

const art: Record<ServiceIcon, ReactNode> = {
  chat: (
    <>
      <g className="pop" style={{ "--d": "0s" } as CSSProperties}>
        <rect x="92" y="16" width="120" height="36" rx="18" fill={V} />
        <path d="M112 34h80" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="pop" style={{ "--d": ".45s" } as CSSProperties}>
        <rect x="28" y="60" width="140" height="36" rx="18" fill={D} />
        <path d="M48 78h98" stroke="#8b93ab" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="pop" style={{ "--d": ".9s" } as CSSProperties}>
        <rect x="132" y="104" width="80" height="34" rx="17" fill={V} />
        {check(171, 121)}
      </g>
    </>
  ),
  workflow: (
    <>
      <path d="M52 75h46M142 75c26 0 20-38 46-38M142 75c26 0 20 38 46 38" stroke={D} strokeWidth="4" />
      <path className="flow" pathLength={100} d="M52 75h46" stroke={V} strokeWidth="4" />
      <path className="flow flow-2" pathLength={100} d="M142 75c26 0 20-38 46-38" stroke={V} strokeWidth="4" />
      <path className="flow flow-2" pathLength={100} d="M142 75c26 0 20 38 46 38" stroke={V} strokeWidth="4" />
      <rect x="18" y="57" width="36" height="36" rx="11" fill={D} />
      <circle cx="36" cy="75" r="6" fill={I} />
      <rect x="97" y="52" width="46" height="46" rx="14" fill={V} />
      <path d="M109 68h22M120 68v11" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="120" cy="84" r="4" fill="#fff" />
      <rect x="186" y="19" width="36" height="36" rx="11" fill={D} />
      <rect x="186" y="95" width="36" height="36" rx="11" fill={D} />
      <g className="pop" style={{ "--d": "1.1s" } as CSSProperties}>{check(203, 37, I)}</g>
      <g className="pop" style={{ "--d": "1.25s" } as CSSProperties}>{check(203, 113, I)}</g>
    </>
  ),
  filter: (
    <>
      {[
        [34, 34, D],
        [72, 58, D],
        [110, 46, D],
        [148, 104, V],
        [186, 72, D],
      ].map(([x, h, fill], i) => (
        <rect
          key={x}
          className="grow"
          style={{ "--d": `${i * 0.1}s` } as CSSProperties}
          x={x}
          y={134 - Number(h)}
          width="26"
          height={h}
          rx="9"
          fill={String(fill)}
        />
      ))}
      <g className="pop" style={{ "--d": ".8s" } as CSSProperties}>
        <circle cx="161" cy="17" r="12" fill={I} />
        <path d="m155 17 4 4 7-8" stroke="#000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  support: (
    <>
      {[18, 60, 102].map((y, i) => (
        <g key={y} className="slide" style={{ "--d": `${i * 0.28}s` } as CSSProperties}>
          <rect x="32" y={y} width="176" height="34" rx="12" fill={D} />
          <path d={`M50 ${y + 17}h${[86, 64, 98][i]}`} stroke="#8b93ab" strokeWidth="5" strokeLinecap="round" />
          <g className="pop" style={{ "--d": `${0.6 + i * 0.28}s` } as CSSProperties}>
            <circle cx="188" cy={y + 17} r="11" fill={i === 2 ? I : V} />
            {check(187, y + 17, i === 2 ? "#000" : "#fff")}
          </g>
        </g>
      ))}
    </>
  ),
  custom: (
    <>
      <rect className="join join-a" x="66" y="21" width="50" height="50" rx="15" fill={V} />
      <rect className="join join-b" x="124" y="21" width="50" height="50" rx="25" fill={I} />
      <rect className="join join-c" x="66" y="79" width="50" height="50" rx="25" fill="#fff" />
      <rect className="join join-d" x="124" y="79" width="50" height="50" rx="15" fill={D} />
    </>
  ),
};
