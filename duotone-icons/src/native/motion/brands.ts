/// Written by `bun run motion` from `motion/`, for `drawings/brands.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AppleLogoIcon: Dance = {
  body: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  leaf: { at: [12.4, 5.2], acts: [{ frames: "swell", time: 0.55 }] },
};

export const LinuxIcon: Dance = {
  body: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  belly: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  beak: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  eyes: { at: [12, 21], acts: [{ frames: "jelly", time: 0.6 }] },
  "foot-l": { at: [12, 22], acts: [{ frames: "thud", time: 0.55 }] },
  "foot-r": { at: [12, 22], acts: [{ frames: "thud", time: 0.55 }] },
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
