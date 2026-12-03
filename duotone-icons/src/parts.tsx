/// The few shapes icons are made of, as data, so one drawing can be painted more than once: as a
/// shape, as a mask that cuts through other shapes, and as an outline.

import type { ReactNode } from "react";

/// The area masks work on, wide enough for shapes that reach past the grid.
export const AREA = { x: -5, y: -5, width: 34, height: 34 };

export type Part = (
  | {
      kind: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
      radius: number;
      transform?: string;
    }
  | { kind: "circle"; cx: number; cy: number; r: number; transform?: string }
  | { kind: "path"; d: string; transform?: string }
  /// A stroked path with round ends.
  | { kind: "line"; d: string; width: number; transform?: string }
) & {
  /// A sheet of a stack, drawn behind the front shape. How see through it was is not kept, only
  /// that it is a sheet of its own, so a gap is cut between sheets.
  opacity?: number;
  /// Names a part that can move on its own, for `motion.css`.
  move?: string;
};

export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  transform?: string,
): Part => ({ kind: "rect", x, y, width, height, radius, transform });

export const circle = (cx: number, cy: number, r: number, transform?: string): Part => ({
  kind: "circle",
  cx,
  cy,
  r,
  transform,
});

export const path = (d: string, transform?: string): Part => ({ kind: "path", d, transform });

export const line = (d: string, width: number, transform?: string): Part => ({
  kind: "line",
  d,
  width,
  transform,
});

/// The same part as a sheet of its own.
export const sheer = (opacity: number, part: Part): Part => ({ ...part, opacity });

/// The same shapes as one part that can move, named for `motion.css`.
export const moving = (move: string, parts: Part[]): Part[] =>
  parts.map((part) => ({ ...part, move }));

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
    <g data-move={move} className={`duotone-${icon}__${move}`}>
      {children}
    </g>
  );

/// The parts of one layer, each named after the layer unless it has a name of its own, so
/// every part of a drawing can move.
export const layered = (layer: string, parts: Part[]): Part[] =>
  parts.map((part) => (part.move === undefined ? { ...part, move: layer } : part));

/// Parts that lie next to each other and move as one, grouped.
function together(parts: readonly Part[]): Part[][] {
  const runs: Part[][] = [];
  for (const part of parts) {
    const last = runs[runs.length - 1];
    if (last && last[0].move === part.move) last.push(part);
    else runs.push([part]);
  }
  return runs;
}

export interface Paint {
  fill?: string;
  fillOpacity?: number;
  /// An outline of this colour around a shape.
  stroke?: string;
  strokeWidth?: number;
}

function Drawn({ part, paint, grow }: { part: Part; paint: Paint; grow: number }) {
  const { fill, fillOpacity, stroke, strokeWidth } = paint;
  const { transform } = part;
  const shape = { fill, fillOpacity, stroke, strokeWidth, strokeLinejoin: "round" as const, transform };
  switch (part.kind) {
    case "rect":
      return (
        <rect
          x={part.x}
          y={part.y}
          width={part.width}
          height={part.height}
          rx={part.radius}
          {...shape}
        />
      );
    case "circle":
      return <circle cx={part.cx} cy={part.cy} r={part.r} {...shape} />;
    case "path":
      return <path d={part.d} {...shape} />;
    case "line":
      return (
        <path
          d={part.d}
          fill="none"
          stroke={stroke ?? fill}
          strokeWidth={part.width + grow}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={transform}
          // So a line that draws itself can be told how far along it is, from 0 to 1.
          pathLength={part.move === undefined ? undefined : 1}
        />
      );
  }
}

/// Parts in one paint. A line is a stroke in the paint's `stroke`, or else its `fill`; `grow`
/// makes it that much wider, for a mask that has to reach past an outline. A part that can
/// move sits in a group of its own.
export function Parts({
  icon,
  parts,
  paint,
  grow = 0,
}: {
  icon: string;
  parts: readonly Part[];
  paint: Paint;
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
