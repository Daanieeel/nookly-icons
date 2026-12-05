/// The few shapes icons are made of, as data, so one drawing can be painted more than once: as a
/// shape, as a mask that cuts through other shapes, and as an outline. Nothing here knows how a
/// picture is drawn, so every renderer (the web's and the phone's) reads the same drawings.

/// The area masks work on, wide enough for shapes that reach past the grid.
export const AREA = { x: -5, y: -5, width: 34, height: 34 };

/// A colour for the brand tone: one for every surface, or one for a light and one for a dark one.
export type Colour = string | readonly [light: string, dark: string];

/// The surface a brand coloured icon sits on.
export type Surface = "light" | "dark";

export const colourOn = (colour: Colour, surface: Surface) =>
  typeof colour === "string" ? colour : colour[surface === "dark" ? 1 : 0];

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
  /// What colour the part has in the brand tone. Without one it keeps the colour of the icon.
  brand?: Colour;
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

/// The same shapes in the colour they have in the brand tone.
export const branded = (colour: Colour, parts: Part[]): Part[] =>
  parts.map((part) => ({ ...part, brand: colour }));

/// The same shapes as one part that can move, named for `motion.css`.
export const moving = (move: string, parts: Part[]): Part[] =>
  parts.map((part) => ({ ...part, move }));

/// The parts of one layer, each named after the layer unless it has a name of its own, so
/// every part of a drawing can move.
export const layered = (layer: string, parts: Part[]): Part[] =>
  parts.map((part) => (part.move === undefined ? { ...part, move: layer } : part));

/// Parts that lie next to each other and move as one, grouped.
export function together(parts: readonly Part[]): Part[][] {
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
