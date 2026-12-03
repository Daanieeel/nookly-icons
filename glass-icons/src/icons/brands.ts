/// The systems an app runs on. Drawn like the real logos, with only the corners softened. In
/// the brand tone each part of the logo is glass in its own colour: Windows has its four
/// colours, Linux its black, white and yellow, and Apple's mark, which has no colour, is black
/// on a light surface and white on a dark one.

import { createGlassIcon } from "../glass-icon.tsx";
import { type Part, circle, moving, path, rect } from "../parts.tsx";
import { BERRY, BLUE, YELLOW, drawn } from "./shapes.ts";

const RED = "#F25022";
const GREEN = "#7FBA00";
const WINDOWS_BLUE = "#00A4EF";
const WINDOWS_YELLOW = "#FFB900";
const BEAK = "#FF8A00";
const FEET = "#FFB400";
const WHITE = "#FFFFFF";
/// Tux is black, which would vanish on a dark surface, so there he is charcoal.
const TUX = ["#232331", "#4A4A5C"] as const;
const APPLE = ["#1D1D1F", "#F5F5F7"] as const;

const PANE = 9.3;
const pane = (n: number, x: number, y: number): Part[] =>
  moving(`pane-${n}`, [rect(x, y, PANE, PANE, 0.9)]);
const PANES: [number, number, number, string][] = [
  [1, 2, 2, RED],
  [2, 12.7, 2, GREEN],
  [3, 2, 12.7, WINDOWS_BLUE],
  [4, 12.7, 12.7, WINDOWS_YELLOW],
];

export const WindowsIcon = /* @__PURE__ */ createGlassIcon(
  drawn("windows", BLUE, {
    back: [rect(5, 5, 14, 14, 2)],
    front: PANES.flatMap(([n, x, y]) => pane(n, x, y)),
    shine: [path("M4.2 7.4C4.4 6 5.2 5.1 6.6 4.8")],
    brand: PANES.map(([n, x, y, color]) => ({
      color,
      strength: 0.12,
      back: moving(`pane-${n}`, [rect(x + 0.8, y + 0.8, PANE, PANE, 0.9)]),
      front: pane(n, x, y),
    })),
  }),
);

const LEAF =
  "M15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701Z";
const APPLE_BODY =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09Z";

export const AppleLogoIcon = /* @__PURE__ */ createGlassIcon(
  drawn("apple-logo", BERRY, {
    back: moving("leaf", [path(LEAF)]),
    front: moving("body", [path(APPLE_BODY)]),
    shine: moving("body", [path("M5 12.6C5 10.6 5.9 9.4 7.4 9.1")]),
    brand: [
      {
        color: APPLE,
        strength: 0.12,
        back: moving("leaf", [path(LEAF)]),
        front: moving("body", [path(APPLE_BODY)]),
      },
    ],
  }),
);

const TUX_BODY =
  "M12 1.4C14.5 1.4 15.4 3.5 15.4 5.7C15.4 7.5 16.6 8.9 17.6 11.3C18.8 14.1 19.4 16.9 18.4 19.2C17.8 20.2 16.4 20.4 15.4 20.4H8.6C7.6 20.4 6.2 20.2 5.6 19.2C4.6 16.9 5.2 14.1 6.4 11.3C7.4 8.9 8.6 7.5 8.6 5.7C8.6 3.5 9.5 1.4 12 1.4Z";
const TUX_BELLY =
  "M12 8.4C14.4 9.2 15.9 12 15.9 15C15.9 17.6 14.3 19.2 12 19.2C9.7 19.2 8.1 17.6 8.1 15C8.1 12 9.6 9.2 12 8.4Z";
const TUX_BEAK = "M10 6.5Q12 5.5 14 6.5Q12 8.3 10 6.5Z";
const TUX_EYES = [circle(10.5, 4.4, 0.9), circle(13.5, 4.4, 0.9)];
const TUX_FEET = [
  ...moving("foot-l", [
    path(
      "M2.6 22.6C2.6 21 4.6 20.2 7.4 20.4L10.6 21.2C11.4 22.2 10.8 23.2 9.6 23.2H4C3.2 23.2 2.6 23 2.6 22.6Z",
    ),
  ]),
  ...moving("foot-r", [
    path(
      "M21.4 22.6C21.4 21 19.4 20.2 16.6 20.4L13.4 21.2C12.6 22.2 13.2 23.2 14.4 23.2H20C20.8 23.2 21.4 23 21.4 22.6Z",
    ),
  ]),
];

/// The penguin's glass is stronger than a logo's usually is: black glass at a low strength
/// turns grey.
const TUX_STRENGTH = 0.55;

export const LinuxIcon = /* @__PURE__ */ createGlassIcon(
  drawn("linux", YELLOW, {
    back: TUX_FEET,
    front: moving("body", [path(TUX_BODY)]),
    hole: moving("belly", [path(TUX_BELLY)]),
    mark: [...moving("beak", [path(TUX_BEAK)]), ...moving("eyes", TUX_EYES)],
    shine: moving("body", [path("M9.3 6.4C9.5 4.8 10 3.8 11 3.3")]),
    brand: [
      { color: FEET, strength: TUX_STRENGTH, back: TUX_FEET },
      {
        color: TUX,
        strength: TUX_STRENGTH,
        front: moving("body", [path(TUX_BODY)]),
        hole: moving("belly", [path(TUX_BELLY)]),
      },
      { color: WHITE, strength: TUX_STRENGTH, front: moving("belly", [path(TUX_BELLY)]) },
      { color: BEAK, strength: TUX_STRENGTH, front: moving("beak", [path(TUX_BEAK)]) },
      { color: WHITE, strength: TUX_STRENGTH, front: moving("eyes", TUX_EYES) },
    ],
  }),
);
