/// Written by `bun run motion` from `motion/`, for `drawings/symbols.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AtIcon: Dance = {
  front: { at: [12, 22.8], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const BanIcon: Dance = {
  front: { acts: [{ frames: "shake", time: 0.6 }] },
};

export const BanknoteIcon: Dance = {
  front: { at: [12, 18.6], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
};

export const BikeIcon: Dance = {
  front: { at: [5.6, 21], acts: [{ frames: "ride", time: 0.8 }] },
  back: { at: [5.6, 21], acts: [{ frames: "ride", time: 0.8 }] },
};

export const BinaryTreeIcon: Dance = {
  "node-1": { at: [12, 4.6], acts: [{ frames: "pop", time: 0.5 }] },
  "node-2": { at: [6.8, 12.4], acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
  "node-3": { at: [17.4, 12.4], acts: [{ frames: "pop", time: 0.5, delay: 0.16 }] },
  "node-4": { at: [3.8, 19.8], acts: [{ frames: "pop", time: 0.5, delay: 0.26 }] },
  "node-5": { at: [10.2, 19.8], acts: [{ frames: "pop", time: 0.5, delay: 0.3 }] },
};

export const ChartPieIcon: Dance = {
  slice: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
};

export const CheckIcon: Dance = {
  tick: { at: [12, 14], acts: [{ frames: "boing", time: 0.3, delay: 0.28 }] },
};

export const CircleDashedIcon: Dance = {
  front: { acts: [{ frames: "round", time: 2.4, loop: true, ease: "linear" }] },
};

export const CircleDotIcon: Dance = {
  ring: { acts: [{ frames: "swell", time: 0.55 }] },
  core: { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
};

export const CircleHelpIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 13], acts: [{ frames: "swell", time: 0.55 }] },
};

export const CircleOffIcon: Dance = {
  front: { acts: [{ frames: "shake", time: 0.6 }] },
};

export const CircleSegmentsIcon: Dance = {
  tr: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6 }] },
  tl: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.06 }] },
  bl: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.12 }] },
  br: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.18 }] },
};

export const CloseIcon: Dance = {
  cross: { at: [12, 12], acts: [{ frames: "spin", time: 0.55 }], hold: { r: 90 } },
};

export const CommandIcon: Dance = {
  front: { acts: [{ frames: "spin", time: 0.55 }] },
};

export const CreditCardIcon: Dance = {
  front: { at: [12, 19.8], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
};

export const DiceIcon: Dance = {
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
};

export const DotIcon: Dance = {
  front: { acts: [{ frames: "boing", time: 0.5 }] },
};

export const DotsIcon: Dance = {
  "dot-1": { at: [4.4, 12], acts: [{ frames: "wave-up", time: 0.55 }] },
  "dot-2": { at: [12, 12], acts: [{ frames: "wave-up", time: 0.55, delay: 0.09 }] },
  "dot-3": { at: [19.6, 12], acts: [{ frames: "wave-up", time: 0.55, delay: 0.18 }] },
};

export const DotsVerticalIcon: Dance = {
  "dot-1": { at: [12, 4.4], acts: [{ frames: "wave-side", time: 0.55 }] },
  "dot-2": { at: [12, 12], acts: [{ frames: "wave-side", time: 0.55, delay: 0.09 }] },
  "dot-3": { at: [12, 19.6], acts: [{ frames: "wave-side", time: 0.55, delay: 0.18 }] },
};

export const EqualIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const FlagCheckeredIcon: Dance = {
  front: { at: [4.4, 12], acts: [{ frames: "flag", time: 0.75 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
};

export const FlagOffIcon: Dance = {
  front: { at: [4.4, 21.2], acts: [{ frames: "shake", time: 0.6 }] },
};

export const FlagPennantIcon: Dance = {
  front: { at: [4.4, 12], acts: [{ frames: "flag", time: 0.75 }] },
};

export const FlagSwallowtailIcon: Dance = {
  front: { at: [4.4, 12], acts: [{ frames: "flag", time: 0.75 }] },
};

export const GitCompareIcon: Dance = {
  from: { at: [5.6, 5.4], acts: [{ frames: "pop", time: 0.5 }] },
  to: { at: [18.4, 18.6], acts: [{ frames: "pop", time: 0.5, delay: 0.3 }] },
};

export const GitMergeIcon: Dance = {
  top: { at: [5.8, 5.4], acts: [{ frames: "pop", time: 0.5 }] },
  merged: { at: [18, 18.4], acts: [{ frames: "pop", time: 0.5, delay: 0.34 }] },
};

export const GripHorizontalIcon: Dance = {
  front: { acts: [{ frames: "lunge-up", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-down", time: 0.55 }] },
};

export const GripVerticalIcon: Dance = {
  left: { at: [8, 12], acts: [{ frames: "grip-left", time: 0.45 }], hold: { x: -1.4 } },
  right: { at: [16, 12], acts: [{ frames: "grip-right", time: 0.45 }], hold: { x: 1.4 } },
};

export const HierarchyIcon: Dance = {
  "node-1": { at: [12, 5.2], acts: [{ frames: "pop", time: 0.5 }] },
  "node-2": { at: [5.8, 18.4], acts: [{ frames: "pop", time: 0.5, delay: 0.26 }] },
  "node-3": { at: [18.2, 18.4], acts: [{ frames: "pop", time: 0.5, delay: 0.34 }] },
};

export const LinkIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
};

export const LinkPlusIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
};

export const MenuIcon: Dance = {
  "line-1": { acts: [{ frames: "slide-line", time: 0.5 }] },
  "line-2": { acts: [{ frames: "slide-line", time: 0.5, delay: 0.07 }] },
  "line-3": { acts: [{ frames: "slide-line", time: 0.5, delay: 0.14 }] },
};

export const MinusIcon: Dance = {
  front: { acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const PaperclipIcon: Dance = {
  front: { at: [14.8, 18], acts: [{ frames: "clip-on", time: 0.65 }] },
  back: { at: [9.3, 22], acts: [{ frames: "jelly", time: 0.6, delay: 0.2 }] },
};

export const PercentIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
};

export const PinOutlineIcon: Dance = {
  head: { at: [12, 12], acts: [{ frames: "stab", time: 0.6 }], hold: { x: -1.3, y: 1.3 } },
  front: { at: [12, 12], acts: [{ frames: "stab", time: 0.6 }], hold: { x: -1.3, y: 1.3 } },
  needle: { at: [5.6, 18.4], acts: [{ frames: "twang", time: 0.65 }] },
};

export const PlusIcon: Dance = {
  cross: { at: [12, 12], acts: [{ frames: "spin", time: 0.55 }], hold: { r: 90 } },
};

export const ProgressIcon: Dance = {
  front: { acts: [{ frames: "whirl", time: 0.75 }] },
  back: { at: [12, 20.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const QuoteIcon: Dance = {
  "quote-1": { at: [7, 18.8], acts: [{ frames: "hop", time: 0.6 }] },
  "quote-2": { at: [17.2, 18.8], acts: [{ frames: "hop", time: 0.6, delay: 0.12 }] },
};

export const ReceiptIcon: Dance = {
  front: { at: [12, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const RouteIcon: Dance = {
  start: { at: [5.2, 18.4], acts: [{ frames: "pop", time: 0.5 }] },
  end: { at: [18.8, 5.6], acts: [{ frames: "pop", time: 0.5, delay: 0.5 }] },
};

export const SamplingIcon: Dance = {
  "pick-1": { acts: [{ frames: "pop", time: 0.5 }] },
  "pick-2": { acts: [{ frames: "pop", time: 0.5, delay: 0.1 }] },
  "pick-3": { acts: [{ frames: "pop", time: 0.5, delay: 0.2 }] },
};

export const ScaleIcon: Dance = {
  beam: { at: [12, 6.2], acts: [{ frames: "tip", time: 0.85 }] },
  back: { at: [12, 6.2], acts: [{ frames: "tip", time: 0.85 }] },
  stand: { at: [12, 20.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const SchemaIcon: Dance = {
  "node-1": { at: [6.7, 5.7], acts: [{ frames: "pop", time: 0.5 }] },
  "node-2": { at: [6.7, 18.3], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "node-3": { at: [17.9, 18.3], acts: [{ frames: "pop", time: 0.5, delay: 0.28 }] },
};

export const ScissorsIcon: Dance = {
  front: { at: [12.3, 12.2], acts: [{ frames: "snip-one", time: 0.7 }] },
  back: { at: [12.3, 11.8], acts: [{ frames: "snip-two", time: 0.7 }] },
};

export const ShareIcon: Dance = {
  "node-1": { at: [5.2, 12], acts: [{ frames: "pop", time: 0.5 }] },
  "node-2": { at: [18.6, 4.6], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "node-3": { at: [18.6, 19.4], acts: [{ frames: "pop", time: 0.5, delay: 0.28 }] },
};

export const SlidersIcon: Dance = {
  "knob-a": { at: [15.2, 6.8], acts: [{ frames: "knob-a", time: 0.55 }], hold: { x: -6.4 } },
  "knob-b": { at: [8.8, 17.2], acts: [{ frames: "knob-b", time: 0.55 }], hold: { x: 6.4 } },
};

export const SnowflakeIcon: Dance = {
  front: { acts: [{ frames: "turn-60", time: 0.65 }] },
};

export const StarIcon: Dance = {
  front: { at: [12, 12.6], acts: [{ frames: "turn-72", time: 0.65 }] },
};

export const StopIcon: Dance = {
  front: { at: [12, 20.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const SubtaskIcon: Dance = {
  parent: { at: [7.7, 9], acts: [{ frames: "jelly", time: 0.6 }] },
  child: { at: [16.3, 17.3], acts: [{ frames: "arrive-left", time: 0.55, delay: 0.16 }] },
};

export const TargetArrowIcon: Dance = {
  front: { at: [11, 13], acts: [{ frames: "shoot", time: 0.65 }] },
  back: { at: [11, 21.2], acts: [{ frames: "thud", time: 0.55, delay: 0.3 }] },
};

export const TargetIcon: Dance = {
  back: { acts: [{ frames: "swell", time: 0.55 }] },
  ring: { acts: [{ frames: "swell", time: 0.55, delay: 0.07 }] },
  core: { acts: [{ frames: "pop", time: 0.5, delay: 0.16 }] },
};

export const TimelineIcon: Dance = {
  "point-1": { at: [3.8, 20.4], acts: [{ frames: "hop", time: 0.6 }] },
  "point-2": { at: [9.2, 13.2], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
  "point-3": { at: [14.8, 17.6], acts: [{ frames: "hop", time: 0.6, delay: 0.2 }] },
  "point-4": { at: [20.2, 9.4], acts: [{ frames: "hop", time: 0.6, delay: 0.3 }] },
};

export const ToggleIcon: Dance = {
  track: { at: [12, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  knob: { at: [16.2, 12], acts: [{ frames: "knob", time: 0.55 }], hold: { x: -6.4 } },
};

export const TopologyIcon: Dance = {
  front: { at: [12, 13], acts: [{ frames: "boing", time: 0.5 }] },
  back: { at: [12, 13], acts: [{ frames: "swell", time: 0.55, delay: 0.08 }] },
};

export const UnlinkIcon: Dance = {
  front: { acts: [{ frames: "lunge-ne", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-sw", time: 0.55 }] },
  spark: { acts: [{ frames: "twinkle", time: 0.65, delay: 0.16 }] },
};

export const VennIcon: Dance = {
  a: { acts: [{ frames: "lunge-right", time: 0.55 }] },
  b: { acts: [{ frames: "lunge-left", time: 0.55 }] },
};

export const WandIcon: Dance = {
  tip: { at: [4, 20], acts: [{ frames: "swish", time: 0.7 }] },
  back: { at: [4, 20], acts: [{ frames: "swish", time: 0.7 }] },
  "spark-1": { at: [7, 5.2], acts: [{ frames: "twinkle", time: 0.65, delay: 0.14 }] },
  "spark-2": { at: [19.4, 3.8], acts: [{ frames: "twinkle", time: 0.65, delay: 0.24 }] },
  "spark-3": { at: [19.4, 16.2], acts: [{ frames: "twinkle", time: 0.65, delay: 0.34 }] },
};

export const WifiIcon: Dance = {
  signal: { at: [12, 18.8], acts: [{ frames: "pop", time: 0.5 }] },
  "arc-1": { at: [12, 18.8], acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
  "arc-2": { at: [12, 18.8], acts: [{ frames: "pop", time: 0.5, delay: 0.24 }] },
};

export const WifiOffIcon: Dance = {
  signal: { acts: [{ frames: "shake", time: 0.6 }] },
  "arc-1": { acts: [{ frames: "shake", time: 0.6 }] },
  "arc-2": { acts: [{ frames: "shake", time: 0.6 }] },
};
