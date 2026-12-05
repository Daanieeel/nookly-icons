/// What a drawing turns out to be for the props it was given: which colours it takes, and how
/// its back shape is cut into sheets. Worked out once here, for every renderer.

import type { Drawing } from "./drawing.ts";
import type { Part, Surface } from "./geometry.ts";

export interface Plan {
  back: Part[];
  front: Part[];
  hole: Part[];
  mark: Part[];
  inlay: Part[];
  /// The surface a logo in its brand tone sits on. Nothing without the tone.
  brand: Surface | undefined;
  /// The back shape, in one piece or in the sheets of a stack, the one behind first.
  sheets: Part[][];
  /// What lies in front of each sheet, which it is cut away from.
  inFront: Part[][];
}

export function plan(
  drawing: Drawing,
  tone: "mono" | "brand" | undefined,
  theme: Surface | undefined,
): Plan {
  const { back = [], front, hole = [], mark = [], inlay = [] } = drawing;
  const brand: Surface | undefined = tone === "brand" ? (theme ?? "light") : undefined;
  // A back shape is one shape, however many parts it has, unless the parts are sheets of a stack.
  const stack = back.some((part) => part.opacity !== undefined);
  const sheets = stack ? back.map((part) => [part]) : back.length > 0 ? [back] : [];
  const inFront = sheets.map((_, at) => [...sheets.slice(at + 1).flat(), ...front]);
  return { back, front, hole, mark, inlay, brand, sheets, inFront };
}
