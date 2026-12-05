/// What every icon shares on a phone, however it is drawn: its props, the provider's defaults
/// and the `<Svg>` around the drawing. The options are the web's own (`../options.ts`).

import { type FunctionComponent, type ReactNode, createContext, useMemo } from "react";
import Svg, { type SvgProps } from "react-native-svg";
import type { GlassOptions } from "../options.ts";

export type { GlassOptions, GlassTone } from "../options.ts";

export interface GlassIconProps
  extends
    Omit<SvgProps, "color" | "children" | "width" | "height" | "viewBox" | "title">,
    GlassOptions {
  /// Width and height. Default 24.
  size?: number | string;
  /// Any hex colour (`#3b82f6`), to draw the icon in whatever the tone is. There is no text
  /// colour to inherit on a phone, so `currentColor` is not understood: pass the colour itself.
  color?: string;
  /// Names the icon for screen readers. Without it the icon counts as decoration.
  title?: string;
  /// Moves the icon the way it moves on hover on the web, while it is `true`: its parts squash,
  /// swing or hop, and keep a pose until it is `false` again. Pass the `pressed` of a
  /// `Pressable`. Without it (not even `false`) the icon never moves, and costs nothing for it.
  pressed?: boolean;
}

export type GlassIcon = FunctionComponent<GlassIconProps>;

export const GlassContext = createContext<GlassOptions>({});

/// Sets how every icon inside looks, for instance following the app's theme. An icon's own
/// props win.
export function GlassIconProvider({
  theme,
  tone,
  strength,
  effects,
  children,
}: GlassOptions & { children: ReactNode }) {
  const options = useMemo(
    () => ({ theme, tone, strength, effects }),
    [theme, tone, strength, effects],
  );
  return <GlassContext.Provider value={options}>{children}</GlassContext.Provider>;
}

/// A copy of the props that can be taken apart, so an icon's own never reach the `<Svg>`.
export const ownProps = (props: GlassIconProps): GlassIconProps => ({ ...props });

export function IconFrame({
  name,
  size = 24,
  title,
  children,
  ...svg
}: Omit<SvgProps, "children" | "color" | "title"> & {
  name: string;
  size?: number | string;
  title?: string;
  children: ReactNode;
}) {
  const named = Boolean(title ?? svg.accessibilityLabel);
  return (
    <Svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={OVERFLOW}
      accessible={named}
      accessibilityRole={named ? "image" : undefined}
      accessibilityLabel={title}
      importantForAccessibility={named ? "auto" : "no-hide-descendants"}
      accessibilityElementsHidden={!named}
      data-glass-icon={name}
      {...svg}
    >
      {children}
    </Svg>
  );
}

/// Some drawings reach a little past the 24 grid, as their light does.
const OVERFLOW = { overflow: "visible" } as const;
