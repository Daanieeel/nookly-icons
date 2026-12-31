/// Written by `bun run motion` from `motion/`, for `drawings/devices.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AppWindowIcon: Dance = {
  front: { at: [12, 20.8], acts: [{ frames: "jelly", time: 0.6 }] },
  "dot-1": { at: [6.2, 6.2], acts: [{ frames: "pop", time: 0.5 }] },
  "dot-2": { at: [9.8, 6.2], acts: [{ frames: "pop", time: 0.5, delay: 0.08 }] },
  bar: { at: [12, 9.5], acts: [{ frames: "boing", time: 0.5, delay: 0.16 }] },
};

export const CameraIcon: Dance = {
  front: { at: [12, 21.6], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [12, 9.4], acts: [{ frames: "hop", time: 0.6 }] },
  lens: { at: [12, 13.6], acts: [{ frames: "wink", time: 0.6, delay: 0.15 }] },
};

export const ChipIcon: Dance = {
  back: { acts: [{ frames: "swell", time: 0.55 }] },
  front: { at: [12, 19], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
};

export const CloudDownloadIcon: Dance = {
  back: { at: [16.6, 8.4], acts: [{ frames: "cloud-bob", time: 0.9, delay: 0.1 }] },
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 14.2], acts: [{ frames: "fall", time: 0.6, delay: 0.1 }] },
};

export const DatabaseIcon: Dance = {
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 13], acts: [{ frames: "ripple", time: 0.55, delay: 0.08 }] },
};

export const DatabaseZapIcon: Dance = {
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 13], acts: [{ frames: "ripple", time: 0.55, delay: 0.08 }] },
};

export const DesktopAlertIcon: Dance = {
  front: { at: [12, 17], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [12, 22.4], acts: [{ frames: "thud", time: 0.55, delay: 0.1 }] },
};

export const DesktopIcon: Dance = {
  front: { at: [12, 17], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [12, 22.4], acts: [{ frames: "thud", time: 0.55, delay: 0.1 }] },
};

export const DevicesIcon: Dance = {
  front: { at: [17.5, 22.4], acts: [{ frames: "hop", time: 0.6 }] },
  mark: { at: [17.5, 22.4], acts: [{ frames: "hop", time: 0.6 }] },
  back: { at: [9.9, 16.2], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const FloppyIcon: Dance = {
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  label: { at: [11, 8.4], acts: [{ frames: "insert", time: 0.6 }] },
  disk: { at: [12, 15], acts: [{ frames: "pop", time: 0.5, delay: 0.18 }] },
};

export const KeyboardIcon: Dance = {
  "key-1": { at: [5.4, 9.4], acts: [{ frames: "press", time: 0.45 }] },
  "key-2": { at: [9.8, 9.4], acts: [{ frames: "press", time: 0.45, delay: 0.07 }] },
  "key-3": { at: [14.2, 9.4], acts: [{ frames: "press", time: 0.45, delay: 0.14 }] },
  "key-4": { at: [18.6, 9.4], acts: [{ frames: "press", time: 0.45, delay: 0.21000000000000002 }] },
  space: { at: [12, 15.2], acts: [{ frames: "press", time: 0.45, delay: 0.3 }] },
  front: { at: [12, 19.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const LaptopIcon: Dance = {
  front: { at: [12, 16.2], acts: [{ frames: "lid-up", time: 0.65 }] },
  back: { at: [12, 20.4], acts: [{ frames: "thud", time: 0.55, delay: 0.15 }] },
};

export const LaptopOffIcon: Dance = {
  front: { at: [12, 16.2], acts: [{ frames: "shake", time: 0.6 }] },
  back: { at: [12, 20.4], acts: [{ frames: "thud", time: 0.55 }] },
};

export const ListEndIcon: Dance = {
  out: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  "out-arrow": { acts: [{ frames: "lunge-right", time: 0.55, delay: 0.04 }] },
};

export const MobileIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "buzz", time: 0.55 }] },
  mark: { at: [12, 12], acts: [{ frames: "buzz", time: 0.55 }] },
};

export const MovieIcon: Dance = {
  back: { at: [3, 10], acts: [{ frames: "clap", time: 0.65 }] },
  front: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6, delay: 0.28 }] },
  mark: { at: [12.8, 15.4], acts: [{ frames: "pop", time: 0.5, delay: 0.3 }] },
};

export const MusicIcon: Dance = {
  front: { at: [12, 20], acts: [{ frames: "groove", time: 0.8 }] },
};

export const PhotoIcon: Dance = {
  front: { at: [12, 21.2], acts: [{ frames: "jelly", time: 0.6 }] },
  sun: { at: [8.2, 8.6], acts: [{ frames: "fall", time: 0.6 }] },
  hills: { at: [12, 18.4], acts: [{ frames: "grow", time: 0.55, delay: 0.08 }] },
};

export const PlugIcon: Dance = {
  front: { at: [12, 22.8], acts: [{ frames: "plug-in", time: 0.65 }] },
};

export const QueueIcon: Dance = {
  order: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const RunnerIcon: Dance = {
  back: { acts: [{ frames: "swell", time: 0.55 }] },
  front: { at: [12, 19], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
};

export const ServerIcon: Dance = {
  front: { at: [12, 21.6], acts: [{ frames: "thud", time: 0.55 }] },
  "light-1": { acts: [{ frames: "blink", time: 0.8, ease: "steps(1)", times: 2 }] },
  "light-2": { acts: [{ frames: "blink", time: 0.8, delay: 0.2, ease: "steps(1)", times: 2 }] },
};

export const TabletIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "tilt", time: 0.75 }] },
  mark: { at: [12, 12], acts: [{ frames: "tilt", time: 0.75 }] },
};

export const TerminalIcon: Dance = {
  window: { at: [12, 20.8], acts: [{ frames: "boing", time: 0.5 }] },
  prompt: { at: [8, 12], acts: [{ frames: "prompt", time: 0.55 }] },
  cursor: { acts: [{ frames: "blink", time: 0.8, delay: 0.1, ease: "steps(1)", times: 2 }] },
};

export const UnplugIcon: Dance = {
  plug: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
  socket: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const VolumeHighIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  "arc-1": { at: [13, 12], acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
  "arc-2": { at: [13, 12], acts: [{ frames: "pop", time: 0.5, delay: 0.24 }] },
};

export const VolumeIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const VolumeLowIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  "arc-1": { at: [13, 12], acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
};

export const VolumeMinusIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const VolumeOffIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "shake", time: 0.6 }] },
  back: { at: [12, 12], acts: [{ frames: "shake", time: 0.6 }] },
  "arc-1": { acts: [{ frames: "shake", time: 0.6 }] },
  "arc-2": { acts: [{ frames: "shake", time: 0.6 }] },
};

export const VolumePlusIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const VolumeXIcon: Dance = {
  front: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [8, 20], acts: [{ frames: "jelly", time: 0.6 }] },
  cross: { at: [19.2, 12], acts: [{ frames: "shake", time: 0.6 }] },
};

export const WebhookIcon: Dance = {
  "node-top": { at: [12, 5.8], acts: [{ frames: "boing", time: 0.5 }] },
  "node-right": { at: [18.8, 17.8], acts: [{ frames: "boing", time: 0.5, delay: 0.08 }] },
  "node-left": { at: [5.2, 17.8], acts: [{ frames: "boing", time: 0.5, delay: 0.16 }] },
};
