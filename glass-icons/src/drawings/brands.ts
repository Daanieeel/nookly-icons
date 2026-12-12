/// The systems an app runs on. Drawn like the real logos, with only the corners softened. In
/// the brand tone each part of the logo is glass in its own colour: Windows has its four
/// colours, Linux its black, white and yellow, and Apple's mark, which has no colour, is black
/// on a light surface and white on a dark one.

import { defineDrawing } from "../drawing.ts";
import { type Part, circle, moving, path, rect, turned } from "../geometry.ts";
import { BERRY, BLUE, YELLOW, drawn, SLATE, GRAPE, PINK } from "./shapes.ts";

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

export const WindowsIcon = /* @__PURE__ */ defineDrawing(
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

export const AppleLogoIcon = /* @__PURE__ */ defineDrawing(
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

export const LinuxIcon = /* @__PURE__ */ defineDrawing(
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

// --- issue-2 icons ---
const GITHUB_PATH =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
const GITHUB = ["#181717", "#FFFFFF"] as const;

export const GithubIcon = /* @__PURE__ */ defineDrawing(
  drawn("github", SLATE, {
    front: moving("mark", [turned("translate(0.96 0.96) scale(0.92)", [path(GITHUB_PATH)])[0]]),
    shine: moving("mark", [turned("translate(0.96 0.96) scale(0.92)", [path("M5.4 10.2C5.8 7.6 7.4 5.6 9.8 4.6")])[0]]),
    brand: [{ color: GITHUB, strength: 0.12, front: moving("mark", [turned("translate(0.96 0.96) scale(0.92)", [path(GITHUB_PATH)])[0]]) }],
  }),
);

const SLACK = [
  ["#36C5F0", "M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"],
  ["#2EB67D", "M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z"],
  ["#ECB22E", "M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"],
  ["#E01E5A", "M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"],
] as const;
const slackBits = (): Part[] =>
  SLACK.flatMap(([, d], at) => moving(`bit-${at + 1}`, [turned("translate(0.96 0.96) scale(0.92)", [path(d)])[0]]));

export const SlackIcon = /* @__PURE__ */ defineDrawing(
  drawn("slack", PINK, {
    front: slackBits(),
    brand: SLACK.map(([color, d], at) => ({
      color,
      strength: 0.12,
      front: moving(`bit-${at + 1}`, [turned("translate(0.96 0.96) scale(0.92)", [path(d)])[0]]),
    })),
  }),
);

const BLURPLE = "#5865F2";
const DISCORD_HEAD = "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z";
const DISCORD_EYES = [
  turned("translate(0.96 0.96) scale(0.92)", [path("M8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189Z")])[0],
  turned("translate(0.96 0.96) scale(0.92)", [path("M15.9948 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z")])[0],
];

export const DiscordIcon = /* @__PURE__ */ defineDrawing(
  drawn("discord", GRAPE, {
    front: moving("head", [turned("translate(0.96 0.96) scale(0.92)", [path(DISCORD_HEAD)])[0]]),
    hole: moving("eyes", DISCORD_EYES),
    shine: moving("head", [turned("translate(0.96 0.96) scale(0.92)", [path("M3.6 9.4C4.6 7.2 6.2 5.6 8.4 4.8")])[0]]),
    brand: [
      {
        color: BLURPLE,
        strength: 0.12,
        front: moving("head", [turned("translate(0.96 0.96) scale(0.92)", [path(DISCORD_HEAD)])[0]]),
        hole: moving("eyes", DISCORD_EYES),
      },
    ],
  }),
);

const TELEGRAM_BLUE = "#26A5E4";
const TELEGRAM_PLANE =
  "M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z";
const PLANE = (): Part[] => moving("plane", [turned("translate(1.68 1.68) scale(0.86)", [path(TELEGRAM_PLANE)])[0]]);

export const TelegramIcon = /* @__PURE__ */ defineDrawing(
  drawn("telegram", BLUE, {
    front: moving("disc", [circle(12, 12, 10.6)]),
    hole: PLANE(),
    shine: moving("disc", [path("M4 10.6C4.5 7.4 6.8 4.8 10 4")]),
    brand: [
      {
        color: TELEGRAM_BLUE,
        strength: 0.12,
        front: moving("disc", [circle(12, 12, 10.6)]),
        hole: PLANE(),
      },
      { color: WHITE, strength: 0.12, front: PLANE() },
    ],
  }),
);
