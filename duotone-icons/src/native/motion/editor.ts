/// Written by `bun run motion` from `motion/`, for `drawings/editor.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const BoldIcon: Dance = {
  front: { at: [12, 19], acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const CodeIcon: Dance = {
  front: { acts: [{ frames: "widen", time: 0.55 }] },
  back: { acts: [{ frames: "tumble", time: 0.55, delay: 0.08 }] },
};

export const ColumnInsertLeftIcon: Dance = {
  front: { at: [6, 12], acts: [{ frames: "arrive-left", time: 0.55 }] },
  back: { acts: [{ frames: "jelly", time: 0.6, delay: 0.18 }] },
};

export const ColumnInsertRightIcon: Dance = {
  front: { at: [18, 12], acts: [{ frames: "arrive-right", time: 0.55 }] },
  back: { acts: [{ frames: "jelly", time: 0.6, delay: 0.18 }] },
};

export const ColumnRemoveIcon: Dance = {
  front: { at: [17.6, 12], acts: [{ frames: "spin", time: 0.55 }] },
  back: { at: [6.6, 21.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const FunctionIcon: Dance = {
  front: { at: [9, 12], acts: [{ frames: "tumble", time: 0.55 }] },
  back: { at: [17.8, 17.1], acts: [{ frames: "spin", time: 0.55 }] },
};

export const GridIcon: Dance = {
  "tile-1": { at: [6.7, 6.7], acts: [{ frames: "pop", time: 0.5 }] },
  "tile-2": { at: [17.3, 6.7], acts: [{ frames: "pop", time: 0.5, delay: 0.08 }] },
  "tile-3": { at: [17.3, 17.3], acts: [{ frames: "pop", time: 0.5, delay: 0.16 }] },
  "tile-4": { at: [6.7, 17.3], acts: [{ frames: "pop", time: 0.5, delay: 0.24 }] },
};

export const GridPlusIcon: Dance = {
  "tile-1": { at: [6.7, 6.7], acts: [{ frames: "pop", time: 0.5 }] },
  "tile-2": { at: [17.3, 6.7], acts: [{ frames: "pop", time: 0.5, delay: 0.08 }] },
  plus: { at: [17.3, 17.3], acts: [{ frames: "spin", time: 0.55 }] },
  "tile-4": { at: [6.7, 17.3], acts: [{ frames: "pop", time: 0.5, delay: 0.16 }] },
};

export const Heading1Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const Heading2Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const Heading3Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const Heading4Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const Heading5Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const Heading6Icon: Dance = {
  letter: { at: [6.8, 18], acts: [{ frames: "jelly", time: 0.6 }] },
  digit: { at: [18, 18], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const HeadingIcon: Dance = {
  front: { at: [12, 19.2], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const ItalicIcon: Dance = {
  front: { at: [8, 19.2], acts: [{ frames: "lean", time: 0.65 }] },
};

export const KanbanIcon: Dance = {
  "column-1": { at: [4.9, 2.6], acts: [{ frames: "drop-column", time: 0.6 }] },
  "column-2": { at: [12, 2.6], acts: [{ frames: "drop-column", time: 0.6, delay: 0.08 }] },
  "column-3": { at: [19.1, 2.6], acts: [{ frames: "drop-column", time: 0.6, delay: 0.16 }] },
};

export const LetterCaseIcon: Dance = {
  front: { at: [8, 18.6], acts: [{ frames: "hop", time: 0.6 }] },
  back: { at: [18, 18.6], acts: [{ frames: "hop", time: 0.6, delay: 0.12 }] },
};

export const ListDetailsIcon: Dance = {
  "box-1": { at: [6.4, 6.8], acts: [{ frames: "pop", time: 0.5 }] },
  "box-2": { at: [6.4, 17.2], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
};

export const ListIcon: Dance = {
  "bullet-1": { at: [4.4, 6], acts: [{ frames: "pop", time: 0.5 }] },
  "bullet-2": { at: [4.4, 12], acts: [{ frames: "pop", time: 0.5, delay: 0.08 }] },
  "bullet-3": { at: [4.4, 18], acts: [{ frames: "pop", time: 0.5, delay: 0.16 }] },
};

export const MathFractionIcon: Dance = {
  top: { acts: [{ frames: "lunge-up", time: 0.55 }] },
  bottom: { acts: [{ frames: "lunge-down", time: 0.55 }] },
  front: { at: [12, 12], acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const MathSymbolsIcon: Dance = {
  front: { at: [6.6, 12], acts: [{ frames: "boing", time: 0.5 }] },
};

export const MaximizeIcon: Dance = {
  front: { acts: [{ frames: "widen", time: 0.55 }] },
  back: { acts: [{ frames: "gather", time: 0.55 }] },
};

export const NumberIcon: Dance = {
  front: { at: [12, 20], acts: [{ frames: "lean", time: 0.65 }] },
};

export const PencilRulerIcon: Dance = {
  pencil: { at: [4, 20], acts: [{ frames: "scribble", time: 0.75 }] },
  ruler: { at: [12, 12], acts: [{ frames: "shake", time: 0.6 }] },
};

export const RectangleIcon: Dance = {
  front: { acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const RectangleTallIcon: Dance = {
  front: { acts: [{ frames: "stretch-y", time: 0.55 }] },
};

export const RegexIcon: Dance = {
  front: { at: [16.4, 8.6], acts: [{ frames: "turn-180", time: 0.65 }] },
  back: { at: [6.8, 21.4], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const ReplaceIcon: Dance = {
  back: { at: [6.2, 6.2], acts: [{ frames: "pop", time: 0.5 }] },
  arrow: { acts: [{ frames: "lunge-down", time: 0.55, delay: 0.1 }] },
  target: { at: [17, 17], acts: [{ frames: "pop", time: 0.5, delay: 0.22 }] },
};

export const RowInsertBottomIcon: Dance = {
  front: { at: [12, 18], acts: [{ frames: "arrive-down", time: 0.55 }] },
  back: { acts: [{ frames: "jelly", time: 0.6, delay: 0.18 }] },
};

export const RowInsertTopIcon: Dance = {
  front: { at: [12, 6], acts: [{ frames: "arrive-up", time: 0.55 }] },
  back: { acts: [{ frames: "jelly", time: 0.6, delay: 0.18 }] },
};

export const RowRemoveIcon: Dance = {
  front: { at: [12, 17.6], acts: [{ frames: "spin", time: 0.55 }] },
  back: { at: [12, 10.8], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const RowsIcon: Dance = {
  front: { at: [12, 11.2], acts: [{ frames: "thud", time: 0.55 }] },
  back: { acts: [{ frames: "lunge-down", time: 0.55, delay: 0.12 }] },
};

export const SelectAllIcon: Dance = {
  back: { acts: [{ frames: "gather", time: 0.55 }] },
  front: { acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
};

export const SeparatorIcon: Dance = {
  up: { acts: [{ frames: "lunge-up", time: 0.55 }] },
  down: { acts: [{ frames: "lunge-down", time: 0.55 }] },
  line: { at: [12, 12], acts: [{ frames: "stretch-x", time: 0.55 }] },
};

export const SidebarLeftCollapseIcon: Dance = {
  column: { at: [2, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
  arrow: { at: [16, 12], acts: [{ frames: "dash-left", time: 0.5 }], hold: { x: -1.4 } },
};

export const SidebarLeftExpandIcon: Dance = {
  column: { at: [2, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
  arrow: { at: [16.2, 12], acts: [{ frames: "dash-right", time: 0.5 }], hold: { x: 1.6 } },
};

export const SidebarLeftIcon: Dance = {
  column: { at: [2, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
};

export const SidebarRightCollapseIcon: Dance = {
  column: { at: [22, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
  arrow: { at: [8, 12], acts: [{ frames: "dash-right", time: 0.5 }], hold: { x: 1.6 } },
};

export const SidebarRightExpandIcon: Dance = {
  column: { at: [22, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
  arrow: { at: [7.8, 12], acts: [{ frames: "dash-left", time: 0.5 }], hold: { x: -1.4 } },
};

export const SidebarRightIcon: Dance = {
  column: { at: [22, 12], acts: [{ frames: "squeeze", time: 0.5 }] },
};

export const SpellcheckIcon: Dance = {
  back: { at: [8.4, 14], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const StrikethroughIcon: Dance = {
  back: { acts: [{ frames: "wiggle", time: 0.65 }] },
};

export const SumIcon: Dance = {
  front: { at: [12, 19.2], acts: [{ frames: "stretch-y", time: 0.55 }] },
};

export const TableIcon: Dance = {
  front: { at: [12, 8.8], acts: [{ frames: "hop", time: 0.6 }] },
  back: { at: [12, 21.6], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const TableOffIcon: Dance = {
  front: { acts: [{ frames: "shake", time: 0.6 }] },
  back: { acts: [{ frames: "shake", time: 0.6 }] },
};

export const TableRowIcon: Dance = {
  front: { acts: [{ frames: "wiggle", time: 0.65 }] },
  back: { at: [12, 12], acts: [{ frames: "jelly", time: 0.6, delay: 0.08 }] },
};

export const TextSizeIcon: Dance = {
  front: { at: [8.5, 19], acts: [{ frames: "louder", time: 0.6 }] },
  back: { at: [17.6, 19], acts: [{ frames: "gather", time: 0.55, delay: 0.05 }] },
};

export const TransformIcon: Dance = {
  front: { acts: [{ frames: "widen", time: 0.55 }] },
  back: { acts: [{ frames: "turn-90", time: 0.65 }] },
};

export const ZoomInIcon: Dance = {
  back: { at: [10, 10], acts: [{ frames: "zoom-in", time: 0.65 }] },
  front: { at: [10, 10], acts: [{ frames: "zoom-in", time: 0.65 }] },
  mark: { at: [10, 10], acts: [{ frames: "zoom-in", time: 0.65 }] },
};

export const ZoomOutIcon: Dance = {
  back: { at: [10, 10], acts: [{ frames: "zoom-out", time: 0.65 }] },
  front: { at: [10, 10], acts: [{ frames: "zoom-out", time: 0.65 }] },
  mark: { at: [10, 10], acts: [{ frames: "zoom-out", time: 0.65 }] },
};
