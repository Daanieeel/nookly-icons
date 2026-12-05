/// An icon's drawing, as data: what is drawn, in which parts, and nothing about how. Both
/// renderers (the web's and the phone's) read these, so a drawing is written once.

import { type Part, layered } from "./geometry.ts";

/// A sign in a round badge on the lower right corner.
export interface Sign {
  /// A line on the 24 grid, drawn in the badge.
  sign: string;
  width?: number;
}

/// An icon's drawing on the 24 grid.
export interface Drawing {
  name: string;
  /// A shape behind the front one. Parts that are `sheer` are sheets of a stack, each stopping
  /// at the outline of the ones in front of it.
  back?: Part[];
  front: Part[];
  /// A hole in the front shape, outlined, so what is behind it shows.
  hole?: Part[];
  /// Details drawn solid on the front shape.
  mark?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
  /// Names the line on top, if it can move on its own.
  overMove?: string;
  badge?: Sign;
}

/// A solid icon's drawing on the 24 grid.
export interface SolidDrawing {
  name: string;
  /// Marks a drawing that is a silhouette rather than an outline, so it is drawn as solid.
  solid?: true;
  /// A shape behind the front one, in the second tone.
  back?: Part[];
  front: Part[];
  /// Cut out of the front shape, so what is behind it shows.
  hole?: Part[];
  /// Details cut through everything, and painted in the second tone.
  mark?: Part[];
  /// Drawn over everything in the brand tone only, in colours of its own: what the logo has in
  /// places that are cut out of the icon.
  inlay?: Part[];
}

/// The width of the outline.
export const OUTLINE = 2.25;
/// How much of the colour the fill takes.
export const TINT = 0.14;
/// The whole icon is a little softer than the colour it is drawn in, so the outline does not
/// shout. One opacity for the group, so nothing is darker where two strokes cross.
export const SOFTNESS = 0.82;
/// The badge keeps clear of a wider circle, which leaves a gap around it.
export const BADGE = { cx: 17.6, cy: 17.6, r: 5.6, clear: 8.4 };
/// The gap between the front shape and the one behind it, on each side of a solid icon.
export const GAP = 1.3;
/// How much of the colour the second tone of a solid icon takes.
export const FAINT = 0.45;

/// Writes a drawing down. It does nothing but check the shape of what is written.
export const defineDrawing = (drawing: Drawing): Drawing => drawing;

/// Writes down a drawing that is drawn as solid.
export const defineSolid = (drawing: SolidDrawing): SolidDrawing => ({ ...drawing, solid: true });

/// The drawing with every part named. What is cut out of the front lies on the front.
export function movable(drawing: Drawing): Drawing {
  return {
    ...drawing,
    back: drawing.back && layered("back", drawing.back),
    front: layered("front", drawing.front),
    hole: drawing.hole && layered("front", drawing.hole),
    mark: drawing.mark && layered("mark", drawing.mark),
    overMove: drawing.over && (drawing.overMove ?? "over"),
  };
}

/// The same for a solid drawing.
export function movableSolid(drawing: SolidDrawing): SolidDrawing {
  return {
    ...drawing,
    back: drawing.back && layered("back", drawing.back),
    front: layered("front", drawing.front),
    hole: drawing.hole && layered("front", drawing.hole),
    mark: drawing.mark && layered("mark", drawing.mark),
    inlay: drawing.inlay && layered("mark", drawing.inlay),
  };
}
