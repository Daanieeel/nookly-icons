/// What every icon shares, however it is drawn: its props and the `<svg>` around the drawing.

import type { ComponentPropsWithoutRef, FunctionComponent, ReactNode } from "react";

export interface PebbleIconProps extends Omit<ComponentPropsWithoutRef<"svg">, "children"> {
  /// Width and height. Default 24.
  size?: number | string;
  /// Names the icon for screen readers. Without it the icon counts as decoration.
  title?: string;
}

export type PebbleIcon = FunctionComponent<PebbleIconProps>;

export function IconFrame({
  name,
  size = 24,
  title,
  children,
  ...svg
}: Omit<PebbleIconProps, "children"> & { name: string; children: ReactNode }) {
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
      data-pebble-icon={name}
      {...svg}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}
