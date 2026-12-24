/// What an icon turns out to be for the props it was given: its colours, whether the light
/// effects show, and the layers to paint. Worked out once here, for every renderer.

import { type Drawing, colourOn } from "./drawing.ts";
import type { GlassOptions } from "./options.ts";
import { type GlassTheme, type Look, hueFrom, lookFor } from "./palette.ts";

/// The size from which the light effects show.
export const EFFECTS_FROM = 24;

/// How strong the glass is unless a caller asks for more or less: subtle, not showy.
export const DEFAULT_STRENGTH = 0.25;

export interface Layer {
  /// What the ids of this layer are made of, after the icon's own.
  suffix: string;
  drawing: Drawing;
  look: Look;
}

export interface Plan {
  surface: GlassTheme;
  lit: boolean;
  /// The look of the icon as a whole, which a badge takes its colour from.
  look: Look;
  /// What to paint, from the back to the front. One layer unless an icon is in its brand tone.
  layers: Layer[];
}

/// A size that is not a number, such as `1.5em`, counts as large.
const small = (size: number | string) => Number(String(size).replace(/px$/, "")) < EFFECTS_FROM;

export function plan(
  drawing: Drawing,
  props: GlassOptions & { color?: string; size?: number | string },
  defaults: GlassOptions,
  /// Whether `currentColor` means anything: it does on a page, which knows the text colour,
  /// and does not on a phone.
  inherits: boolean,
): Plan {
  const { theme, tone, strength, effects, color, size = 24 } = props;
  const chosen = tone ?? defaults.tone ?? "neutral";
  const own = chosen === "color" ? drawing.hue : null;
  const surface = theme ?? defaults.theme ?? "light";

  const asked = inherits && color === "currentColor" ? color : hueFrom(color ?? "");
  const paint = color === undefined ? own : asked;
  const strong = strength ?? defaults.strength;
  const look = lookFor(paint, surface, strong ?? DEFAULT_STRENGTH);
  const lit = effects ?? defaults.effects ?? !small(size);
  // An icon in the brand tone is its layers, each in a colour of its own. A colour asked for wins.
  const branded = chosen === "brand" && color === undefined ? drawing.brand : undefined;
  const layers: Layer[] = branded
    ? branded.map((layer, at) => ({
        suffix: `-${at}`,
        drawing: {
          name: drawing.name,
          hue: drawing.hue,
          back: layer.back ?? [],
          front: layer.front ?? [],
          hole: layer.hole,
          mark: layer.mark,
          shine: layer.shine,
        },
        look: lookFor(
          hueFrom(colourOn(layer.color, surface)),
          surface,
          strong ?? layer.strength ?? DEFAULT_STRENGTH,
        ),
      }))
    : [{ suffix: "", drawing, look }];
  return { surface, lit, look, layers };
}
