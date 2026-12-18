/// Written by `bun run motion` from `motion/`, for `drawings/brands.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AppleLogoIcon: Dance = {
  body: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  leaf: { at: [12.4, 5.2], acts: [{ frames: "swell", time: 0.55 }] },
};

export const BunIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const DiscordIcon: Dance = {
  head: { at: [12, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  eyes: { acts: [{ frames: "blink", time: 0.8, delay: 0.1, ease: "steps(1)", times: 2 }] },
};

export const GithubIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const JavaScriptIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const LinuxIcon: Dance = {
  body: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  belly: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  beak: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  eyes: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  "foot-l": { at: [12, 22], acts: [{ frames: "thud", time: 0.55 }] },
  "foot-r": { at: [12, 22], acts: [{ frames: "thud", time: 0.55 }] },
};

export const NodeJsIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const OpenTelemetryIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const PythonIcon: Dance = {
  blue: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  yellow: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
};

export const SlackIcon: Dance = {
  "bit-1": { at: [7, 7], acts: [{ frames: "boing", time: 0.5 }] },
  "bit-2": { at: [17, 7], acts: [{ frames: "boing", time: 0.5, delay: 0.07 }] },
  "bit-3": { at: [17, 17], acts: [{ frames: "boing", time: 0.5, delay: 0.14 }] },
  "bit-4": { at: [7, 17], acts: [{ frames: "boing", time: 0.5, delay: 0.21000000000000002 }] },
};

export const TelegramIcon: Dance = {
  plane: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const TypeScriptIcon: Dance = {
  mark: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const WindowsIcon: Dance = {
  "pane-1": { at: [6.65, 6.65], acts: [{ frames: "boing", time: 0.5 }] },
  "pane-2": { at: [17.35, 6.65], acts: [{ frames: "boing", time: 0.5, delay: 0.07 }] },
  "pane-4": { at: [17.35, 17.35], acts: [{ frames: "boing", time: 0.5, delay: 0.14 }] },
  "pane-3": {
    at: [6.65, 17.35],
    acts: [{ frames: "boing", time: 0.5, delay: 0.21000000000000002 }],
  },
};
