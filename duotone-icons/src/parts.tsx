/// Draws the parts of a drawing as DOM SVG. The parts themselves are data, in `geometry.ts`.

import type { ReactNode } from "react";
import { type Part, type Paint, type Surface, colourOn, together } from "./geometry.ts";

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
    <g data-move={move} className={`duotone-${icon}__${move}`}>
      {children}
    </g>
  );

function Drawn({
  part,
  paint,
  grow,
  brand,
}: {
  part: Part;
  paint: Paint;
  grow: number;
  brand?: Surface;
}) {
  // Only what is painted in the icon's own colour takes the brand colour: masks stay as they are.
  const own = brand && part.brand ? colourOn(part.brand, brand) : undefined;
  const fill = own && paint.fill === "currentColor" ? own : paint.fill;
  const { fillOpacity, strokeWidth } = paint;
  const stroke = own && paint.stroke === "currentColor" ? own : paint.stroke;
  const { transform } = part;
  const shape = {
    fill,
    fillOpacity,
    stroke,
    strokeWidth,
    strokeLinejoin: "round" as const,
    transform,
  };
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
/// move sits in a group of its own. With a `brand` surface, parts that have a brand colour
/// are painted in it.
export function Parts({
  icon,
  parts,
  paint,
  grow = 0,
  brand,
}: {
  icon: string;
  parts: readonly Part[];
  paint: Paint;
  grow?: number;
  brand?: Surface;
}) {
  return together(parts).map((run, index) => (
    // A drawing never changes, so a shape's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <Movable key={index} icon={icon} move={run[0].move}>
      {run.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <Drawn key={at} part={part} paint={paint} grow={grow} brand={brand} />
      ))}
    </Movable>
  ));
}
