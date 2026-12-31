/// An icon's drawing, as data: what is drawn, in which parts, and nothing about how. Both
/// renderers (the web's and the phone's) read these, so a drawing is written once.

import { type Part, layered } from "./geometry.ts";

/// A sign in a round badge on the lower right corner.
export interface Sign {
  /// A line on the 24 grid, cut out of the badge.
  sign: string;
  width?: number;
}

/// What fills a sign. Only a closed one is a shape; filling an open one would close its corners
/// over, so a tick would turn into a wedge.
export const signFill = (sign: string) => (/z$/i.test(sign) ? "#000" : "none");

/// An icon's drawing on the 24 grid.
export interface Drawing {
  name: string;
  /// A solid shape behind the front one. Parts that are `sheer` are sheets of a stack, each
  /// with a gap to the ones in front of it.
  back?: Part[];
  front: Part[];
  /// Cut out of the front shape, so what is behind it shows.
  hole?: Part[];
  /// Details cut through everything.
  mark?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
  /// Names the line on top, if it can move on its own.
  overMove?: string;
  badge?: Sign;
}

/// The gap between the front shape and the one behind it, on each side.
export const GAP = 1.3;
/// The badge keeps clear of a wider circle, which leaves a gap around it.
export const BADGE = { cx: 17.6, cy: 17.6, r: 6.2, clear: 8.4 };

/// Writes a drawing down. It does nothing but check the shape of what is written.
export const defineDrawing = (drawing: Drawing): Drawing => drawing;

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
