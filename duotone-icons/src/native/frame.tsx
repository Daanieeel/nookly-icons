/// What every icon shares on a phone, however it is drawn: its props and the `<Svg>` around
/// the drawing.

import type { FunctionComponent, ReactNode } from "react";
import Svg, { type SvgProps } from "react-native-svg";

export interface DuotoneIconProps extends Omit<
  SvgProps,
  "children" | "width" | "height" | "viewBox" | "title"
> {
  /// Width and height. Default 24.
  size?: number | string;
  /// Names the icon for screen readers. Without it the icon counts as decoration.
  title?: string;
  /// `mono` is one colour, the one in `color`. `brand` paints the logos (Windows, Linux) in the
  /// colours of their brand; every other icon stays as it is. Default `mono`.
  tone?: "mono" | "brand";
  /// The surface a `brand` icon sits on, for logos that need another colour on a dark one.
  /// Default `light`.
  theme?: "light" | "dark";
  /// The colour of the icon. There is no text colour to follow on a phone, so pass the one the
  /// text round the icon has. Without one the icon is black.
  color?: string;
  /// Moves the icon the way it moves on hover on the web, while it is `true`: its parts squash,
  /// swing or hop, and keep a pose until it is `false` again. Pass the `pressed` of a
  /// `Pressable`. Without it (not even `false`) the icon never moves, and costs nothing for it.
  pressed?: boolean;
}

export type DuotoneIcon = FunctionComponent<DuotoneIconProps>;

/// Some drawings reach a little past the 24 grid.
const OVERFLOW = { overflow: "visible" } as const;

export function IconFrame({
  name,
  size = 24,
  title,
  children,
  ...svg
}: Omit<DuotoneIconProps, "children"> & { name: string; children: ReactNode }) {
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
      data-duotone-icon={name}
      {...svg}
    >
      {children}
    </Svg>
  );
}
