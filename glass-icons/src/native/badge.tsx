/// The round badge that carries a sign (add, remove, warning) on an icon.

import type { ReactNode } from "react";
import { Circle, Defs, G, Mask, Path, Rect } from "react-native-svg";
import { BADGE, CLEAR, type Sign, signFill } from "../drawing.ts";
import { AREA, Movable } from "./parts.tsx";

export function Badged({
  id,
  badge: { sign, width = 2.5 },
  paint,
  children,
}: {
  id: string;
  badge: Sign;
  paint: string;
  children: ReactNode;
}) {
  return (
    <>
      <Defs>
        <Mask id={`${id}-clear-badge`} maskUnits="userSpaceOnUse" {...AREA}>
          <Rect {...AREA} fill="#fff" />
          <Circle cx={BADGE.cx} cy={BADGE.cy} r={CLEAR} fill="#000" />
        </Mask>
        <Mask id={`${id}-sign`} maskUnits="userSpaceOnUse" {...AREA}>
          <Rect {...AREA} fill="#fff" />
          <Path
            d={sign}
            fill={signFill(sign)}
            stroke="#000"
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Mask>
      </Defs>
      <G mask={`url(#${id}-clear-badge)`}>{children}</G>
      <Movable move="badge">
        <G data-part="badge" mask={`url(#${id}-sign)`}>
          <Circle {...BADGE} fill={paint} />
        </G>
      </Movable>
    </>
  );
}
