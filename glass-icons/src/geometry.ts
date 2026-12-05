/// The few shapes icons are made of, as data, so one drawing can be painted in any colour:
/// once as the back shape, again as a mask, and again as a mark. Nothing here knows how a
/// picture is drawn, so every renderer (the web's and the phone's) reads the same drawings.

/// The area filters and masks work on, wide enough for shapes that reach past the grid.
export const AREA = { x: -5, y: -5, width: 34, height: 34 };

export type Part = Geometry & {
  /// For a see through sheet of the back shape: how solid it is, from 0 to 1.
  opacity?: number;
  /// Names a part that can move on its own, for `motion.css`.
  move?: string;
};

type Geometry =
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
  | { kind: "line"; d: string; width: number; transform?: string };

export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  transform?: string,
): Part => ({ kind: "rect", x, y, width, height, radius, transform });

export const circle = (cx: number, cy: number, r: number): Part => ({
  kind: "circle",
  cx,
  cy,
  r,
});

export const path = (d: string): Part => ({ kind: "path", d });

export const line = (d: string, width: number): Part => ({ kind: "line", d, width });

/// The same shape, see through.
export const sheer = (opacity: number, part: Part): Part => ({ ...part, opacity });

/// The same shapes, all turned or moved together.
export const turned = (transform: string, parts: Part[]): Part[] =>
  parts.map((part) => ({ ...part, transform }));

/// The same shapes as one part that can move, named for `motion.css`.
export const moving = (move: string, parts: Part[]): Part[] =>
  parts.map((part) => ({ ...part, move }));

/// The parts of one layer, each named after the layer unless it has a name of its own, so
/// every part of a drawing can move.
export const layered = (layer: string, parts: Part[]): Part[] =>
  parts.map((part) => (part.move === undefined ? { ...part, move: layer } : part));

/// Parts that lie next to each other and move as one, grouped.
export function together(parts: Part[]): Part[][] {
  const runs: Part[][] = [];
  for (const part of parts) {
    const last = runs[runs.length - 1];
    if (last && last[0].move === part.move) last.push(part);
    else runs.push([part]);
  }
  return runs;
}
