/// Written by `bun run motion` from `motion/`, for `drawings/core.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const ArrowDownIcon: Dance = {
  front: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const ArrowLeftIcon: Dance = {
  front: { acts: [{ frames: "lunge-left", time: 0.55 }] },
};

export const ArrowRightIcon: Dance = {
  front: { acts: [{ frames: "lunge-right", time: 0.55 }] },
};

export const ArrowUpIcon: Dance = {
  front: { acts: [{ frames: "lunge-up", time: 0.55 }] },
};

export const BookIcon: Dance = {
  cover: { at: [2.6, 13.7], acts: [{ frames: "cover", time: 0.55 }], hold: { ky: -9, sx: 0.82 } },
  pages: { acts: [{ frames: "pages", time: 0.55 }], hold: { x: 0.8, y: -0.8 } },
};

export const BookmarkIcon: Dance = {
  ribbon: { at: [10, 21], acts: [{ frames: "drop", time: 0.6 }] },
  behind: { at: [15.5, 16], acts: [{ frames: "drop", time: 0.6, delay: 0.09 }] },
};

export const CalendarClockIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  face: { at: [12, 15.2], acts: [{ frames: "jelly", time: 0.6, delay: 0.06 }] },
  hands: { at: [12, 15.2], acts: [{ frames: "whirl", time: 0.75 }] },
};

export const CalendarGridIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "day-1": { at: [7.4, 13.2], acts: [{ frames: "pop", time: 0.5 }] },
  "day-2": { at: [12, 13.2], acts: [{ frames: "pop", time: 0.5, delay: 0.07 }] },
  "day-3": { at: [16.6, 13.2], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "day-4": { at: [7.4, 17.9], acts: [{ frames: "pop", time: 0.5, delay: 0.07 }] },
  "day-5": { at: [12, 17.9], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "day-6": { at: [16.6, 17.9], acts: [{ frames: "pop", time: 0.5, delay: 0.21000000000000002 }] },
};

export const CalendarIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  today: { at: [8.2, 18.2], acts: [{ frames: "today", time: 0.6 }], hold: { x: 7.6 } },
};

export const CardsIcon: Dance = {
  "card-back": { at: [12, 21], acts: [{ frames: "card-back", time: 0.55 }], hold: { r: 14 } },
  "card-front": { at: [12, 21], acts: [{ frames: "card-front", time: 0.55 }], hold: { r: -11 } },
};

export const ChartIcon: Dance = {
  "bar-1": { at: [5.6, 19.8], acts: [{ frames: "grow", time: 0.55 }] },
  "bar-2": { at: [12, 19.8], acts: [{ frames: "grow", time: 0.55, delay: 0.09 }] },
  "bar-3": { at: [18.4, 19.8], acts: [{ frames: "grow", time: 0.55, delay: 0.18 }] },
};

export const CheckSquareIcon: Dance = {
  shadow: { at: [14, 17.8], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
  box: { at: [10.4, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  tick: { at: [10.4, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const ClipboardCheckIcon: Dance = {
  clip: { at: [12, 12.4], acts: [{ frames: "clip", time: 0.55 }] },
  board: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.5, delay: 0.2 }] },
  tick: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.5, delay: 0.2 }] },
};

export const CloudCheckIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const CloudIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const CloudOffIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const CloudStormIcon: Dance = {
  front: { at: [12, 13], acts: [{ frames: "shake", time: 0.6 }] },
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9 }] },
  mark: { at: [12, 14.5], acts: [{ frames: "flash", time: 0.6 }] },
};

export const CloudUpIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 14.7], acts: [{ frames: "rise", time: 0.6, delay: 0.1 }] },
};

export const CloudXIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 14.6], acts: [{ frames: "spin", time: 0.55 }] },
};

export const ColumnsIcon: Dance = {
  divider: { acts: [{ frames: "slide", time: 0.6 }] },
  front: { at: [12, 20.8], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const DashboardIcon: Dance = {
  "tile-d-shine": { acts: [{ frames: "tile-d-shine", time: 0.6 }], hold: { y: 5.2 } },
};

export const FileIcon: Dance = {
  sheet: { at: [14, 10], acts: [{ frames: "sheet", time: 0.55 }], hold: { x: 1.8, y: -1.8 } },
  front: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  fold: { at: [10.6, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FileImportIcon: Dance = {
  mark: { at: [10.3, 14], acts: [{ frames: "fall", time: 0.6 }] },
  front: { at: [10.3, 22.4], acts: [{ frames: "jelly", time: 0.6, delay: 0.22 }] },
  back: { at: [14.2, 18.6], acts: [{ frames: "thud", time: 0.55, delay: 0.28 }] },
};

export const FolderIcon: Dance = {
  flap: { at: [12, 22], acts: [{ frames: "flap", time: 0.55 }], hold: { kx: -10, sy: 0.82 } },
  pocket: { at: [11, 18.4], acts: [{ frames: "pocket", time: 0.55 }] },
};

export const FolderOffIcon: Dance = {
  flap: { at: [12, 22], acts: [{ frames: "shake", time: 0.6 }] },
  pocket: { at: [12, 22], acts: [{ frames: "shake", time: 0.6 }] },
};

export const GearIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "cog", time: 0.65 }], hold: { r: 90 } },
  back: { acts: [{ frames: "swell", time: 0.55, delay: 0.05 }] },
};

export const GraduationCapIcon: Dance = {
  cap: { at: [12, 19], acts: [{ frames: "toss", time: 0.7 }] },
  tassel: { at: [20.8, 9], acts: [{ frames: "tassel", time: 0.85 }] },
};

export const NoteIcon: Dance = {
  page: { at: [10.3, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "line-1": { at: [10.3, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "line-2": { at: [10.3, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "line-3": { at: [10.3, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const PencilIcon: Dance = {
  front: { at: [5.4, 19.2], acts: [{ frames: "scribble", time: 0.75 }] },
  mark: { at: [5.4, 19.2], acts: [{ frames: "scribble", time: 0.75 }] },
  back: { at: [9.4, 21.8], acts: [{ frames: "jelly", time: 0.6, delay: 0.15 }] },
};

export const PinIcon: Dance = {
  head: { at: [12, 12], acts: [{ frames: "stab", time: 0.6 }], hold: { x: -1.3, y: 1.3 } },
  needle: { at: [5.6, 18.4], acts: [{ frames: "twang", time: 0.65 }] },
  spot: { at: [15.2, 14.6], acts: [{ frames: "pin-thud", time: 0.65 }] },
};

export const PotIcon: Dance = {
  pan: { at: [12, 22.4], acts: [{ frames: "rattle", time: 0.65 }] },
  "steam-1": { at: [9, 6.4], acts: [{ frames: "steam", time: 1.1, loop: true, ease: "ease-out" }] },
  "steam-2": {
    at: [15, 6.4],
    acts: [{ frames: "steam", time: 1.1, delay: 0.35, loop: true, ease: "ease-out" }],
  },
};

export const ScreenIcon: Dance = {
  board: { at: [11.3, 18.6], acts: [{ frames: "jelly", time: 0.6 }] },
  stand: { at: [11, 22.6], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
  bubble: { at: [17.2, 6.6], acts: [{ frames: "speak", time: 0.6 }] },
  "line-1": { at: [11.3, 18.6], acts: [{ frames: "jelly", time: 0.6 }] },
  "line-2": { at: [11.3, 18.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const SearchIcon: Dance = {
  back: { at: [10, 10], acts: [{ frames: "scan", time: 0.85 }] },
  front: { at: [10, 10], acts: [{ frames: "scan", time: 0.85 }] },
};

export const SearchXIcon: Dance = {
  back: { at: [10, 10], acts: [{ frames: "scan", time: 0.85 }] },
  front: { at: [10, 10], acts: [{ frames: "scan", time: 0.85 }] },
};

export const StackIcon: Dance = {
  top: { at: [12, 7.2], acts: [{ frames: "layer-top", time: 0.55 }], hold: { y: -2.4 } },
  low: { at: [12, 16.4], acts: [{ frames: "layer-low", time: 0.55 }], hold: { y: 1.6 } },
  middle: { at: [12, 11.8], acts: [{ frames: "jelly", time: 0.55 }] },
};

export const TrashIcon: Dance = {
  lid: { at: [4.4, 8.8], acts: [{ frames: "lid", time: 0.6 }], hold: { x: -0.6, y: -2.2, r: -17 } },
  bin: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const WarningIcon: Dance = {
  sign: { at: [12, 22.2], acts: [{ frames: "rock", time: 0.7 }] },
  bang: { at: [12, 22.2], acts: [{ frames: "rock-bang", time: 0.7 }] },
};
