/// The systems an app runs on. Drawn like the real logos, with only the corners softened. In
/// the brand tone each part of the logo is glass in its own colour: Windows has its four
/// colours, Linux its black, white and yellow, and Apple's mark, which has no colour, is black
/// on a light surface and white on a dark one.

import { defineDrawing } from "../drawing.ts";
import { type Part, circle, line, moving, path, rect, turned } from "../geometry.ts";
import { BERRY, BLUE, YELLOW, drawn, SLATE, GRAPE, PINK, LIME, ORANGE } from "./shapes.ts";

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

// --- issue-modlog icons: runtimes and languages ---
const NODE_S =
  "M19.099 13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z";
const NODE_RING =
  "M11.998 24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z";
const NODE = "#5FA04E";

const BUN_BODY =
  "M12 22.596c6.628 0 12-4.338 12-9.688 0-3.318-2.057-6.248-5.219-7.986-1.286-.715-2.297-1.357-3.139-1.89C14.058 2.025 13.08 1.404 12 1.404c-1.097 0-2.334.785-3.966 1.821a49.92 49.92 0 0 1-2.816 1.697C2.057 6.66 0 9.59 0 12.908c0 5.35 5.372 9.687 12 9.687v.001Z";
const BUN_STRANDS = [
  "M10.599 4.715c.334-.759.503-1.58.498-2.409 0-.145.202-.187.23-.029.658 2.783-.902 4.162-2.057 4.624-.124.048-.199-.121-.103-.209a5.763 5.763 0 0 0 1.432-1.977Z",
  "M12.657 4.613a5.82 5.82 0 0 0-.782-2.306v-.016c-.069-.123.086-.263.185-.172 1.962 2.111 1.307 4.067.556 5.051-.082.103-.23-.003-.189-.126a5.85 5.85 0 0 0 .23-2.431Z",
  "M14.433 4.052a5.727 5.727 0 0 0-1.612-1.806v-.014c-.112-.085-.024-.274.114-.218 2.595 1.087 2.774 3.18 2.459 4.407a.116.116 0 0 1-.049.071.11.11 0 0 1-.153-.026.122.122 0 0 1-.022-.083 5.891 5.891 0 0 0-.737-2.331Z",
  "M9.346 4.613c-.617.546-1.282.76-2.063 1-.117 0-.195-.078-.156-.181 1.752-.909 2.376-1.649 2.999-2.778 0 0 .155-.118.188.085 0 .304-.349 1.329-.968 1.874Z",
];
const BUN_MOUTH =
  "M14.291 15.85a2.957 2.957 0 0 1-.937 1.553c-.346.346-.8.565-1.286.62a2.178 2.178 0 0 1-1.327-.62 2.955 2.955 0 0 1-.925-1.553.244.244 0 0 1 .064-.198.234.234 0 0 1 .193-.069h3.965a.226.226 0 0 1 .19.07c.05.053.073.125.063.197Z";
const BUN_EYES = [
  "M8.833 13.674a1.862 1.862 0 0 1-2.384-.245 1.98 1.98 0 0 1-.233-2.447c.207-.319.503-.566.848-.713a1.84 1.84 0 0 1 1.092-.11c.366.075.703.261.967.531a1.98 1.98 0 0 1 .408 2.114 1.931 1.931 0 0 1-.698.869v.001Z",
  "M17.328 13.679a1.86 1.86 0 0 1-2.381-.253 1.964 1.964 0 0 1-.547-1.366c0-.384.11-.76.32-1.079.207-.319.503-.567.849-.713a1.844 1.844 0 0 1 1.093-.108c.367.076.704.262.968.534a1.98 1.98 0 0 1 .4 2.117 1.932 1.932 0 0 1-.702.868Z",
];
const BT = "translate(0.7 0.7) scale(0.9)";
const BT_SHADOW = "translate(1.9 2.1) scale(0.9)";
/// The face is painted, not glass: at the logo's usual strength it would be see through.
const BUN_STRENGTH = 0.85;
const BUN_BODY_COLOUR = "#FBF0DF";
const BUN_OUTLINE = ["#1B1712", "#5A4E40"] as const;
const BUN_SHADE = "#D4C1A6";
const BUN_EYE = "#14151A";
const BUN_CHEEK = "#FEBBD0";
const BUN_MOUTH_RED = "#B71422";
const BUN_TONGUE = "#FF6B8B";
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const BUN_CHEEKS = [ellipse(4.5, 15.2, 2, 1.25), ellipse(19.5, 15.2, 2, 1.25)];
const BUN_TONGUE_SHAPE = ellipse(12, 17.3, 1.9, 0.95);
const BUN_GLINTS = [ellipse(8.55, 11.25, 0.65, 0.65), ellipse(17.05, 11.25, 0.65, 0.65)];

const PYTHON_BLUE_SNAKE =
  "M14.25 0.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05z M7.95 2.16l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z";
const PYTHON_YELLOW_SNAKE =
  "M21.04 6.11l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01z M14.57 20.36l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z";
const PYTHON_BLUE = "#3776AB";
const PYTHON_YELLOW = "#FFD43B";

const TYPESCRIPT_LETTERS = [
  "M18.488 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201z",
  "M3.375 9.938h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
];
const TYPESCRIPT = "#3178C6";

const JAVASCRIPT_LETTERS = [
  "M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067z",
  "M13.051 11.031h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
];
const JAVASCRIPT = "#F7DF1E";

const OPENTELEMETRY_ORANGE_PATH =
  "M12.6974 13.1173c-1.0224 1.0224-1.0224 2.68 0 3.7024 1.0224 1.0224 2.68 1.0224 3.7024 0 1.0224-1.0223 1.0224-2.68 0-3.7024-1.0223-1.0223-2.68-1.0223-3.7024 0z M15.4651 15.8874c-.5063.5063-1.3267.5063-1.833 0s-.5063-1.3266 0-1.833c.5063-.5062 1.3267-.5062 1.833 0 .5063.504.5063 1.3267 0 1.833z M16.356 0.2355l-1.6041 1.6042c-.314.314-.314.83 0 1.144L21.015 9.247c.314.314.83.314 1.144 0l1.6042-1.6041c.314-.314.314-.83 0-1.144L17.4976.2354c-.314-.314-.8276-.314-1.1416 0z M5.1173 20.734c.2848-.2848.2848-.7497 0-1.0345l-.8155-.8155c-.2848-.2848-.7497-.2848-1.0345 0l-1.6845 1.6845-.0024.0024-.4625-.4625c-.2556-.2556-.6718-.2556-.925 0-.2556.2556-.2556.6718 0 .925l2.775 2.775c.2556.2556.6718.2556.925 0 .2532-.2556.2556-.6718 0-.925l-.4625-.4625.0024-.0024z";
const OPENTELEMETRY_BLUE_PATH =
  "M13.6029 4.841l-3.5637 3.5637c-.3164.3164-.3164.8374 0 1.1538l2.2006 2.2005c1.5554-1.1197 3.7365-.981 5.1361.4187l1.7819-1.7818c.3164-.3165.3164-.8374 0-1.1538l-4.401-4.401c-.3165-.319-.8374-.319-1.1539 0z M11.3148 12.6865l-1.2999-1.2999c-.3043-.3043-.8033-.3043-1.1076 0l-4.5836 4.586c-.3042.3043-.3042.8033 0 1.1076l2.5973 2.5973c.3043.3043.8033.3043 1.1076 0l2.9478-2.9527c-.6231-1.2877-.5112-2.8431.3384-4.0383z";
const OPENTELEMETRY_BLUE = "#425CC7";
const OPENTELEMETRY_ORANGE = "#F5A800";

const T = "translate(0.96 0.96) scale(0.92)";
const at = (d: string) => turned(T, [path(d)])[0];
const stroked = (d: string, width: number) => turned(T, [line(d, width)])[0];
const NODE_BOLD = 0.8;
const NODE_PARTS = [
  at(NODE_RING),
  stroked(NODE_RING, NODE_BOLD),
  at(NODE_S),
  stroked(NODE_S, NODE_BOLD),
];
const bunAt = (d: string) => turned(BT, [path(d)])[0];
const bunShadow = (d: string) => turned(BT_SHADOW, [path(d)])[0];
const bunStroked = (d: string, width: number) => turned(BT, [line(d, width)])[0];
const BUN_FACE = [...BUN_STRANDS.map(bunAt), bunAt(BUN_MOUTH), ...BUN_EYES.map(bunAt)];

export const NodeJsIcon = /* @__PURE__ */ defineDrawing(
  drawn("node-js", LIME, {
    front: moving("mark", NODE_PARTS),
    shine: moving("mark", [path("M5.2 7.6C5.6 6.6 6.4 5.8 7.4 5.2")]),
    brand: [{ color: NODE, strength: 0.12, front: moving("mark", NODE_PARTS) }],
  }),
);

export const BunIcon = /* @__PURE__ */ defineDrawing(
  drawn("bun", ORANGE, {
    front: moving("mark", [bunAt(BUN_BODY)]),
    hole: moving("mark", BUN_FACE),
    shine: moving("mark", [path("M4.6 10.6C4.9 8.6 6.2 7.2 8 6.6")]),
    brand: [
      { color: BUN_OUTLINE, strength: BUN_STRENGTH, back: moving("shadow", [bunShadow(BUN_BODY)]) },
      {
        color: BUN_BODY_COLOUR,
        strength: 0.12,
        back: moving("mark", [bunAt(BUN_BODY)]),
      },
      { color: BUN_SHADE, strength: BUN_STRENGTH, back: moving("mark", BUN_STRANDS.map(bunAt)) },
      { color: BUN_CHEEK, strength: BUN_STRENGTH, back: moving("face", BUN_CHEEKS.map(bunAt)) },
      { color: BUN_MOUTH_RED, strength: BUN_STRENGTH, back: moving("face", [bunAt(BUN_MOUTH)]) },
      { color: BUN_TONGUE, strength: BUN_STRENGTH, back: moving("face", [bunAt(BUN_TONGUE_SHAPE)]) },
      { color: BUN_EYE, strength: BUN_STRENGTH, back: moving("face", BUN_EYES.map(bunAt)) },
      { color: "#FFFFFF", strength: BUN_STRENGTH, back: moving("face", BUN_GLINTS.map(bunAt)) },
      { color: BUN_OUTLINE, strength: BUN_STRENGTH, back: moving("mark", [bunStroked(BUN_BODY, 0.9)]) },
    ],
  }),
);

export const PythonIcon = /* @__PURE__ */ defineDrawing(
  drawn("python", BLUE, {
    front: [
      ...moving("blue", [at(PYTHON_BLUE_SNAKE)]),
      ...moving("yellow", [at(PYTHON_YELLOW_SNAKE)]),
    ],
    shine: moving("blue", [path("M3.2 8.4C3.4 5.8 5 4.2 7.6 3.6")]),
    brand: [
      { color: PYTHON_BLUE, strength: 0.12, front: moving("blue", [at(PYTHON_BLUE_SNAKE)]) },
      { color: PYTHON_YELLOW, strength: 0.12, front: moving("yellow", [at(PYTHON_YELLOW_SNAKE)]) },
    ],
  }),
);

export const TypeScriptIcon = /* @__PURE__ */ defineDrawing(
  drawn("typescript", BLUE, {
    front: moving("mark", [rect(0, 0, 24, 24, 2.4, T)]),
    hole: moving("mark", TYPESCRIPT_LETTERS.map(at)),
    shine: moving("mark", [path("M4.6 8C4.8 6 6 4.8 8 4.6")]),
    brand: [
      {
        color: TYPESCRIPT,
        strength: 0.12,
        front: moving("mark", [rect(0, 0, 24, 24, 2.4, T)]),
        hole: moving("mark", TYPESCRIPT_LETTERS.map(at)),
      },
    ],
  }),
);

export const JavaScriptIcon = /* @__PURE__ */ defineDrawing(
  drawn("javascript", YELLOW, {
    front: moving("mark", [rect(0, 0, 24, 24, 2.4, T)]),
    hole: moving("mark", JAVASCRIPT_LETTERS.map(at)),
    shine: moving("mark", [path("M4.6 8C4.8 6 6 4.8 8 4.6")]),
    brand: [
      {
        color: JAVASCRIPT,
        strength: 0.12,
        front: moving("mark", [rect(0, 0, 24, 24, 2.4, T)]),
        hole: moving("mark", JAVASCRIPT_LETTERS.map(at)),
      },
    ],
  }),
);

export const OpenTelemetryIcon = /* @__PURE__ */ defineDrawing(
  drawn("opentelemetry", GRAPE, {
    front: moving("mark", [at(OPENTELEMETRY_ORANGE_PATH), at(OPENTELEMETRY_BLUE_PATH)]),
    shine: moving("mark", [path("M19.6 3.4C20.6 3.6 21.4 4.2 21.8 5")]),
    brand: [
      { color: OPENTELEMETRY_ORANGE, strength: 0.12, front: moving("mark", [at(OPENTELEMETRY_ORANGE_PATH)]) },
      { color: OPENTELEMETRY_BLUE, strength: 0.12, front: moving("mark", [at(OPENTELEMETRY_BLUE_PATH)]) },
    ],
  }),
);
