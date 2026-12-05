/// Draws the parts of a drawing with `react-native-svg`. The parts themselves are data, in
/// `../geometry.ts`, the web's own.

import type { ReactNode } from "react";
import { Circle, G, Path, Rect } from "react-native-svg";
import { type Paint, type Part, type Surface, colourOn, together } from "../geometry.ts";

export * from "../geometry.ts";

/// A group around a part that moves. Every copy of the part gets one, in the masks too, so
/// they all move together. The shape keeps its own transform inside.
///
/// There is no stylesheet on a phone, so `motion.css` does not apply. The name stays, as
/// `data-move`, for a press animation to find the part by later.
export const Movable = ({ move, children }: { move: string | undefined; children: ReactNode }) =>
  move === undefined ? children : <G data-move={move}>{children}</G>;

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
        <Rect
          x={part.x}
          y={part.y}
          width={part.width}
          height={part.height}
          rx={part.radius}
          {...shape}
        />
      );
    case "circle":
      return <Circle cx={part.cx} cy={part.cy} r={part.r} {...shape} />;
    case "path":
      return <Path d={part.d} {...shape} />;
    case "line":
      return (
        <Path
          d={part.d}
          fill="none"
          stroke={stroke ?? fill}
          strokeWidth={part.width + grow}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={transform}
        />
      );
  }
}

/// Parts in one paint. A line is a stroke in the paint's `stroke`, or else its `fill`; `grow`
/// makes it that much wider, for a mask that has to reach past an outline. A part that can
/// move sits in a group of its own. With a `brand` surface, parts that have a brand colour
/// are painted in it.
export function Parts({
  parts,
  paint,
  grow = 0,
  brand,
}: {
  parts: readonly Part[];
  paint: Paint;
  grow?: number;
  brand?: Surface;
}) {
  return together(parts).map((run, index) => (
    // A drawing never changes, so a shape's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <Movable key={index} move={run[0].move}>
      {run.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <Drawn key={at} part={part} paint={paint} grow={grow} brand={brand} />
      ))}
    </Movable>
  ));
}
