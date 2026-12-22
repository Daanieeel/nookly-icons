/// What every icon shares, however it is drawn: its props and the `<svg>` around the drawing.

import type { ComponentPropsWithoutRef, FunctionComponent, ReactNode } from "react";

export interface DuotoneIconProps extends Omit<ComponentPropsWithoutRef<"svg">, "children"> {
  /// Width and height. Default 24.
  size?: number | string;
  /// Names the icon for screen readers. Without it the icon counts as decoration.
  title?: string;
  /// `mono` is the colour of the text round the icon. `brand` paints the logos (Windows, Linux)
  /// and the file types (JSON, YAML) in the colours of their brand; every other icon stays as it
  /// is. Default `mono`.
  tone?: "mono" | "brand";
  /// The surface a `brand` icon sits on, for logos that need another colour on a dark one.
  /// Default `light`.
  theme?: "light" | "dark";
}

export type DuotoneIcon = FunctionComponent<DuotoneIconProps>;

export function IconFrame({
  name,
  size = 24,
  title,
  children,
  ...svg
}: Omit<DuotoneIconProps, "children"> & { name: string; children: ReactNode }) {
  const named = Boolean(title ?? svg["aria-label"] ?? svg["aria-labelledby"]);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      overflow="visible"
      focusable="false"
      aria-hidden={named ? undefined : true}
      role={named ? "img" : undefined}
      data-duotone-icon={name}
      {...svg}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
