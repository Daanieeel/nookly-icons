/// Draws the parts of a drawing with `react-native-svg`. The parts themselves are data, in
/// `../geometry.ts`, the web's own.

import { type ReactNode, useContext } from "react";
import { Circle, G, Path, Rect } from "react-native-svg";
import { type Part, together } from "../geometry.ts";
import { DanceContext } from "./dance.ts";

export * from "../geometry.ts";

/// A group around a part that moves. Every copy of the part gets one, in the masks too, so
/// they all move together. The shape keeps its own transform inside.
///
/// There is no stylesheet on a phone, so `motion.css` does not apply. The name stays, as
/// `data-move`, and a pressed icon finds the part by it and moves it (see `dance.ts`). A part
/// that has nothing to do gets no ref, so a still icon is the same tree as before.
export function Movable({ move, children }: { move: string | undefined; children: ReactNode }) {
  const dancer = useContext(DanceContext);
  if (move === undefined) return children;
  return (
    <G ref={dancer?.hook(move)} data-move={move}>
      {children}
    </G>
  );
}

/// A fill shape made wider all around by a stroke of its own paint.
const widened = (paint: string, grow: number | undefined) =>
  grow ? { stroke: paint, strokeWidth: grow, strokeLinejoin: "round" as const } : {};

function Drawn({ part, paint, grow }: { part: Part; paint: string; grow?: number }) {
  const { transform, opacity } = part;
  const around = widened(paint, grow);
  switch (part.kind) {
    case "rect":
      return (
        <Rect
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
        <Circle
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
      return <Path d={part.d} fill={paint} transform={transform} opacity={opacity} {...around} />;
    case "line":
      return (
        <Path
          d={part.d}
          fill="none"
          stroke={paint}
          strokeWidth={part.width + (grow ?? 0)}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={transform}
          opacity={opacity}
        />
      );
  }
}

export function Parts({ parts, paint, grow }: { parts: Part[]; paint: string; grow?: number }) {
  return together(parts).map((run, index) => (
    // A drawing never changes, so a shape's place in it is its identity.
    // oxlint-disable-next-line react/no-array-index-key
    <Movable key={index} move={run[0].move}>
      {run.map((part, at) => (
        // oxlint-disable-next-line react/no-array-index-key
        <Drawn key={at} part={part} paint={paint} grow={grow} />
      ))}
    </Movable>
  ));
}
