/// Written by `bun run motion` from `motion/`, for `drawings/arrows.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const ArrowAutofitWidthIcon: Dance = {
  left: { acts: [{ frames: "lunge-left", time: 0.55 }] },
  right: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  shaft: { at: [12, 17], acts: [{ frames: "stretch-x", time: 0.55 }] },
  back: { at: [12, 6.4], acts: [{ frames: "stretch-x", time: 0.55, delay: 0.1 }] },
};

export const ArrowBackUpIcon: Dance = {
  front: { at: [14, 14], acts: [{ frames: "hook-back", time: 0.6 }] },
};

export const ArrowBarToLeftIcon: Dance = {
  front: { acts: [{ frames: "lunge-left", time: 0.55 }] },
  back: { at: [4, 12], acts: [{ frames: "bar", time: 0.55 }] },
};

export const ArrowBarToRightIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  back: { at: [20, 12], acts: [{ frames: "bar", time: 0.55 }] },
};

export const ArrowDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const ArrowForwardUpIcon: Dance = {
  front: { at: [10, 14], acts: [{ frames: "hook-forward", time: 0.6 }] },
};

export const ArrowLineDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const ArrowLineLeftIcon: Dance = {
  front: { acts: [{ frames: "lunge-left", time: 0.55 }] },
};

export const ArrowLineRightIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
};

export const ArrowLineUpIcon: Dance = {
  front: { acts: [{ frames: "lunge-up", time: 0.55 }] },
};

export const ArrowUpIcon: Dance = {
  front: { acts: [{ frames: "lunge-up", time: 0.55 }] },
};

export const ArrowUpRightIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const ArrowsDiffIcon: Dance = {
  top: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  bottom: { acts: [{ frames: "lunge-left", time: 0.55, delay: 0.08 }] },
};

export const ArrowsExchangeIcon: Dance = {
  "arrow-right": { acts: [{ frames: "lunge-right", time: 0.55 }] },
  "arrow-left": { acts: [{ frames: "lunge-left", time: 0.55, delay: 0.08 }] },
};

export const ArrowsMaximizeIcon: Dance = {
  ne: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  sw: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
};

export const ArrowsMinimizeIcon: Dance = {
  ne: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
  sw: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const CaretDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const CaretRightIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
};

export const ChevronDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const ChevronLeftIcon: Dance = {
  front: { acts: [{ frames: "lunge-left", time: 0.55 }] },
};

export const ChevronRightIcon: Dance = {
  tip: { at: [12, 12], acts: [{ frames: "dash-right", time: 0.5 }], hold: { x: 1.6 } },
};

export const ChevronUpIcon: Dance = {
  front: { acts: [{ frames: "lunge-up", time: 0.55 }] },
};

export const ChevronsDownUpIcon: Dance = {
  top: { acts: [{ frames: "lunge-down", time: 0.55 }] },
  bottom: { acts: [{ frames: "lunge-up", time: 0.55 }] },
};

export const ChevronsUpDownIcon: Dance = {
  up: { acts: [{ frames: "lunge-up", time: 0.55 }] },
  down: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const DownloadIcon: Dance = {
  arrow: { at: [12, 16.4], acts: [{ frames: "fall", time: 0.6 }] },
  tray: { at: [12, 20.6], acts: [{ frames: "jelly", time: 0.5, delay: 0.25 }] },
};

export const ExternalLinkIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  back: { at: [10.3, 22], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
};

export const HistoryIcon: Dance = {
  arrow: { at: [12.2, 12], acts: [{ frames: "rewind", time: 0.7 }] },
  hands: { at: [12.4, 12.4], acts: [{ frames: "unwhirl", time: 0.75 }] },
  back: { at: [12.2, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const LoaderIcon: Dance = {
  front: { acts: [{ frames: "round", time: 0.8, loop: true, ease: "linear" }] },
};

export const LogoutIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  back: { at: [7.7, 12], acts: [{ frames: "bar", time: 0.55 }] },
};

export const PauseIcon: Dance = {
  left: { at: [7.3, 20.6], acts: [{ frames: "thud", time: 0.55 }] },
  right: { at: [16.7, 20.6], acts: [{ frames: "thud", time: 0.55, delay: 0.12 }] },
};

export const PlayIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
};

export const RefreshIcon: Dance = {
  front: { acts: [{ frames: "whirl", time: 0.75 }] },
};

export const RepeatIcon: Dance = {
  front: { acts: [{ frames: "turn-180", time: 0.65 }] },
};

export const RepeatOffIcon: Dance = {
  front: { acts: [{ frames: "jelly", time: 0.6 }] },
};

export const RestoreIcon: Dance = {
  front: { at: [12.2, 12], acts: [{ frames: "unwhirl", time: 0.75 }] },
  back: { at: [12.2, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const SelectorIcon: Dance = {
  up: { acts: [{ frames: "lunge-up", time: 0.55 }] },
  down: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const TrendingDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-se", time: 0.55 }] },
};

export const TrendingUpIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const UploadIcon: Dance = {
  front: { at: [12, 15], acts: [{ frames: "rise", time: 0.6 }] },
  back: { at: [12, 20.6], acts: [{ frames: "jelly", time: 0.5, delay: 0.1 }] },
};
