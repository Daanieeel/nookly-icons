/// The round badge that carries a sign (add, remove, warning) on an icon.

import type { ReactNode } from "react";
import { BADGE, CLEAR, type Sign, signFill } from "./drawing.ts";
import { AREA, Movable } from "./parts.tsx";

export type { Sign } from "./drawing.ts";

export function Badged({
  icon,
  id,
  badge: { sign, width = 2.5 },
  paint,
  children,
}: {
  icon: string;
  id: string;
  badge: Sign;
  paint: string;
  children: ReactNode;
}) {
  return (
    <>
      <mask id={`${id}-clear-badge`} maskUnits="userSpaceOnUse" {...AREA}>
        <rect {...AREA} fill="#fff" />
        <circle cx={BADGE.cx} cy={BADGE.cy} r={CLEAR} fill="#000" />
      </mask>
      <mask id={`${id}-sign`} maskUnits="userSpaceOnUse" {...AREA}>
        <rect {...AREA} fill="#fff" />
        <path
          d={sign}
          fill={signFill(sign)}
          stroke="#000"
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g mask={`url(#${id}-clear-badge)`}>{children}</g>
      <Movable icon={icon} move="badge">
        <g data-part="badge" mask={`url(#${id}-sign)`}>
          <circle {...BADGE} fill={paint} />
        </g>
      </Movable>
    </>
  );
}
