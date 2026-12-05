/// What a caller can ask of a glass icon on any platform, as types alone. The web's props and
/// the phone's both build on these, so the two stay one API.

import type { GlassTheme } from "./palette.ts";

export type GlassTone = "neutral" | "color" | "brand";

export interface GlassOptions {
  /// The surface the icon sits on. Default `light`.
  theme?: GlassTheme;
  /// `neutral` is grey, `color` is the icon's own colour, `brand` paints the logos (Windows,
  /// Linux) in the colours of their brand and leaves every other icon grey. Default `neutral`.
  tone?: GlassTone;
  /// How pronounced the glass is, from 0 to 1. Default 0.25.
  strength?: number;
  /// The light effects: soft blur, shading and a bright rim. They are slow to paint in a
  /// long list and too small to see in a small icon. Default: from 24 pixels up.
  effects?: boolean;
}
