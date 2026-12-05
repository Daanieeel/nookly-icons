/// Draws the parts of a drawing as DOM SVG. The parts themselves are data, in `geometry.ts`.

import type { ReactNode } from "react";
import { type Part, together } from "./geometry.ts";

export * from "./geometry.ts";

/// A group around a part that moves. Every copy of the part gets one, in the masks too, so
/// they all move together. The shape keeps its own transform inside.
///
/// `motion.css` finds a drawing's part by the class: a browser looks a class up at once, where
/// it would try hundreds of attribute rules on every part.
export const Movable = ({
  icon,
  move,
  children,
}: {
  icon: string;
  move: string | undefined;
  children: ReactNode;
}) =>
  move === undefined ? (
    children
  ) : (
    <g data-move={move} className={`glass-${icon}__${move}`}>
      {children}
    </g>
  );

/// A fill shape made wider all around by a stroke of its own paint.
const widened = (paint: string, grow: number | undefined) =>
  grow ? { stroke: paint, strokeWidth: grow, strokeLinejoin: "round" as const } : {};

function Drawn({ part, paint, grow }: { part: Part; paint: string; grow?: number }) {
  const { transform, opacity } = part;
  const around = widened(paint, grow);
  switch (part.kind) {
    case "rect":
      return (
        <rect
          x={part.x}
          y={part.y}
          width={part.width}
          height={part.height}
          rx={part.radius}
          fill={paint}
          transform={transform}
          opacity={opacity}
          {...around}
        />
      );
    case "circle":
      return (
        <circle
          cx={part.cx}
          cy={part.cy}
          r={part.r}
          fill={paint}
          transform={transform}
          opacity={opacity}
          {...around}
        />
      );
    case "path":
      return <path d={part.d} fill={paint} transform={transform} opacity={opacity} {...around} />;
    case "line":
      return (
        <path
          d={part.d}
          fill="none"
          stroke={paint}
          strokeWidth={part.width + (grow ?? 0)}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={transform}
          opacity={opacity}
          // So a line that draws itself can be told how far along it is, from 0 to 1.
          pathLength={part.move === undefined ? undefined : 1}
        />
      );
  }
}

export function Parts({
  icon,
  parts,
  paint,
  grow,
}: {
  icon: string;
  parts: Part[];
  paint: string;
  grow?: number;
}) {
  return together(parts).map((run, index) => (
    // A drawing never changes, so a shape's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <Movable key={index} icon={icon} move={run[0].move}>
      {run.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <Drawn key={at} part={part} paint={paint} grow={grow} />
      ))}
    </Movable>
  ));
}
