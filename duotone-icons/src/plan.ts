/// What a drawing turns out to be for the props it was given: which colours it takes, how its
/// back shape is cut into sheets, and what its layers are made of. Worked out once here, for
/// every renderer.

import type { Drawing, SolidDrawing } from "./drawing.ts";
import type { Part, Surface } from "./geometry.ts";

/// The surface a logo in its brand tone sits on. Nothing without the tone.
export const brandOf = (
  tone: "mono" | "brand" | undefined,
  theme: Surface | undefined,
): Surface | undefined => (tone === "brand" ? (theme ?? "light") : undefined);

export interface Plan {
  back: Part[];
  front: Part[];
  hole: Part[];
  mark: Part[];
  /// A hole is outlined, but a line cut through the shape, such as the gap round a strike, only
  /// parts what lies on either side of it.
  outlined: Part[];
  brand: Surface | undefined;
  /// The back shape, in one piece or in the sheets of a stack, the one behind first.
  sheets: Part[][];
  /// What lies in front of each sheet, where it stops.
  inFront: Part[][];
}

export function plan(
  drawing: Drawing,
  tone: "mono" | "brand" | undefined,
  theme: Surface | undefined,
): Plan {
  const { back = [], front, hole = [], mark = [] } = drawing;
  const outlined = hole.filter((part) => part.kind !== "line");
  // A back shape is one shape, however many parts it has, unless the parts are sheets of a stack.
  const stack = back.some((part) => part.opacity !== undefined);
  const sheets = stack ? back.map((part) => [part]) : back.length > 0 ? [back] : [];
  const inFront = sheets.map((_, at) => [...sheets.slice(at + 1).flat(), ...front]);
  return { back, front, hole, mark, outlined, brand: brandOf(tone, theme), sheets, inFront };
}

/// A layer is one shape, however many parts it has: the parts are tinted together, so where two
/// overlap the tint is no stronger, and an outline stops where it runs into another part, so
/// only the outline of the whole shape is drawn. A line is only ever a stroke, and a shape's
/// outline stops where a line runs into it, so a shaft flows into its arrowhead.
export function layerOf(parts: readonly Part[]) {
  const shapes = parts.filter((part) => part.kind !== "line");
  const lines = parts.filter((part) => part.kind === "line");
  return { shapes, lines, joined: shapes.length + lines.length > 1 };
}

export function planSolid(
  drawing: SolidDrawing,
  tone: "mono" | "brand" | undefined,
  theme: Surface | undefined,
) {
  const { back = [], front, hole = [], mark = [], inlay = [] } = drawing;
  return { back, front, hole, mark, inlay, brand: brandOf(tone, theme) };
}
