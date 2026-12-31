/// An icon's drawing, as data: what is drawn, in which parts, and nothing about how. Both
/// renderers (the web's and the phone's) read these, so a drawing is written once.

import type { GlassTheme, Hue } from "./palette.ts";
import { type Part, layered } from "./geometry.ts";

/// A colour for the brand tone: one for every surface, or one for a light and one for a dark one.
export type Colour = string | readonly [light: string, dark: string];

export const colourOn = (colour: Colour, surface: GlassTheme) =>
  typeof colour === "string" ? colour : colour[surface === "dark" ? 1 : 0];

export interface Sign {
  /// A line on the 24 grid, cut out of the badge.
  sign: string;
  width?: number;
}

/// What fills a sign. Only a closed one is a shape; filling an open one would close its corners
/// over, so a tick would turn into a wedge.
export const signFill = (sign: string) => (/z$/i.test(sign) ? "#000" : "none");

/// The round badge in the lower right corner. The picture keeps clear of a wider circle, which
/// leaves a gap.
export const BADGE = { cx: 17.6, cy: 17.6, r: 6.2 };
export const CLEAR = 8.4;

/// One part of an icon in its brand colour: its own back shape and pane of glass. Layers lie on
/// top of each other, the last in front.
export interface BrandLayer extends Partial<
  Pick<Drawing, "back" | "front" | "hole" | "mark" | "shine">
> {
  color: Colour;
  /// How pronounced the glass is, unless the caller asks for something else.
  strength?: number;
}

/// An icon's drawing on the 24 grid: a solid back shape and a pane of frosted glass over it.
export interface Drawing {
  name: string;
  hue: Hue;
  back: Part[];
  front: Part[];
  /// Cut out of the glass.
  hole?: Part[];
  /// Flat details on the glass.
  mark?: Part[];
  /// A line on top of the mark.
  over?: string;
  overWidth?: number;
  /// Names the line on top, if it can move on its own.
  overMove?: string;
  /// A sign in a round badge on the lower right corner.
  badge?: Sign;
  /// Where the glass catches the light.
  shine?: Part[];
  /// What the drawing looks like in the brand tone, as layers of their own colour.
  brand?: BrandLayer[];
}

/// Writes a drawing down. It does nothing but check the shape of what is written.
export const defineDrawing = (drawing: Drawing): Drawing => drawing;

/// The drawing with every part named. The shine and what is cut out lie on the glass, so
/// they go where the front goes.
export function movable(drawing: Drawing): Drawing {
  return {
    ...drawing,
    back: layered("back", drawing.back),
    front: layered("front", drawing.front),
    hole: drawing.hole && layered("front", drawing.hole),
    mark: drawing.mark && layered("mark", drawing.mark),
    shine: drawing.shine && layered("front", drawing.shine),
    brand: drawing.brand?.map((layer) => ({
      ...layer,
      back: layer.back && layered("back", layer.back),
      front: layer.front && layered("front", layer.front),
      hole: layer.hole && layered("front", layer.hole),
      mark: layer.mark && layered("mark", layer.mark),
      shine: layer.shine && layered("front", layer.shine),
    })),
    overMove: drawing.over && (drawing.overMove ?? "over"),
  };
}
