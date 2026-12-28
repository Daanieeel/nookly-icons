/// Everyday symbols: weather, food, places and other things you can point at.

import { defineDrawing } from "../drawing.ts";
import { circle, line, moving, path, rect } from "../geometry.ts";
import { FlagIcon } from "./interface.ts";

export const AtIcon = /* @__PURE__ */ defineDrawing({
  name: "at",
  front: [
    circle(12, 12, 10.8),
  ],
  mark: [
    line("M12 8.8a3.2 3.2 0 1 0 .01 0M15.2 9v4.2a1.8 1.8 0 0 0 3.6 0V12a6.8 6.8 0 1 0-3.2 5.8", 1.9),
  ],
});

export const BanIcon = /* @__PURE__ */ defineDrawing({
  name: "ban",
  front: [
    line("M12 3.5999999999999996a8.4 8.4 0 1 1-.01 0Z", 3.6),
    line("M6.4 6.4l11.2 11.2", 3.6),
  ],
});

export const BikeIcon = /* @__PURE__ */ defineDrawing({
  name: "bike",
  back: [
    circle(5.6, 16, 5),
    circle(18.4, 16, 5),
  ],
  front: [
    line("M5.6 16l4-6.6h5.8l3 6.6M9.6 9.4l2.6 6.6M7.6 6h3M15.4 9.4L14 5h3", 2.5),
  ],
});

export const BinaryTreeIcon = /* @__PURE__ */ defineDrawing({
  name: "binary-tree",
  front: [
    ...moving("branches", [
      line("M12 4.6L6.8 12.4M12 4.6l5.4 7.8M6.8 12.4l-3 7.4M6.8 12.4l3.4 7.4", 2.2),
    ]),
    ...moving("node-1", [
      circle(12, 4.6, 3.2),
    ]),
    ...moving("node-2", [
      circle(6.8, 12.4, 2.8),
    ]),
    ...moving("node-3", [
      circle(17.4, 12.4, 2.8),
    ]),
    ...moving("node-4", [
      circle(3.8, 19.8, 2.6),
    ]),
    ...moving("node-5", [
      circle(10.2, 19.8, 2.6),
    ]),
  ],
});

export const CheckIcon = /* @__PURE__ */ defineDrawing({
  name: "check",
  front: [
    ...moving("tick", [
      line("M4.4 12.6l5 5L19.8 7", 4.2),
    ]),
  ],
});

export const CircleDashedIcon = /* @__PURE__ */ defineDrawing({
  name: "circle-dashed",
  front: [
    line("M10 3.8a8.4 8.4 0 0 1 4 0M17.8 6a8.4 8.4 0 0 1 2.2 3.2M20.2 13.6a8.4 8.4 0 0 1-1.8 3.6M14.8 19.9a8.4 8.4 0 0 1-4.1.4M6.8 18.5a8.4 8.4 0 0 1-2.4-3.2M3.6 11.4a8.4 8.4 0 0 1 1.3-4M6.8 5.4l.3-.2", 3.4),
  ],
});

export const CircleDotIcon = /* @__PURE__ */ defineDrawing({
  name: "circle-dot",
  front: [
    ...moving("ring", [
      line("M12 3.5999999999999996a8.4 8.4 0 1 1-.01 0Z", 3.2),
    ]),
    ...moving("core", [
      circle(12, 12, 3.8),
    ]),
  ],
});

export const CircleOffIcon = /* @__PURE__ */ defineDrawing({
  name: "circle-off",
  front: [
    line("M12 3.5999999999999996a8.4 8.4 0 1 1-.01 0Z", 3.4),
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M4.92 1.88l17.2 17.2M1.88 4.92l17.2 17.2", 1.5),
    ]),
  ],
});

export const CloseIcon = /* @__PURE__ */ defineDrawing({
  name: "close",
  front: [
    ...moving("cross", [
      line("M6 6l12 12M18 6L6 18", 4.2),
    ]),
  ],
});

export const CommandIcon = /* @__PURE__ */ defineDrawing({
  name: "command",
  front: [
    line("M9 6.4v11.2A2.6 2.6 0 1 1 6.4 15h11.2a2.6 2.6 0 1 1-2.6 2.6V6.4A2.6 2.6 0 1 1 17.6 9H6.4A2.6 2.6 0 1 1 9 6.4Z", 2.8),
  ],
});

export const DotIcon = /* @__PURE__ */ defineDrawing({
  name: "dot",
  front: [
    circle(12, 12, 10),
  ],
});

export const DotsIcon = /* @__PURE__ */ defineDrawing({
  name: "dots",
  front: [
    ...moving("dot-1", [
      circle(4.4, 12, 2.6),
    ]),
    ...moving("dot-2", [
      circle(12, 12, 2.6),
    ]),
    ...moving("dot-3", [
      circle(19.6, 12, 2.6),
    ]),
  ],
});

export const DotsVerticalIcon = /* @__PURE__ */ defineDrawing({
  name: "dots-vertical",
  front: [
    ...moving("dot-1", [
      circle(12, 4.4, 2.6),
    ]),
    ...moving("dot-2", [
      circle(12, 12, 2.6),
    ]),
    ...moving("dot-3", [
      circle(12, 19.6, 2.6),
    ]),
  ],
});

export const FingerprintIcon = /* @__PURE__ */ defineDrawing({
  name: "fingerprint",
  back: [
    line("M4.4 8a8.6 8.6 0 0 1 15.2 0M3.8 15.4V12M20.2 12v3.4", 2.5),
  ],
  front: [
    line("M8 19.8V12a4 4 0 0 1 8 0v2c0 2.2.3 3.8 1 5.4M12 12.2v3c0 2.2.4 3.8 1.2 5.4", 2.5),
  ],
});

export const GitCompareIcon = /* @__PURE__ */ defineDrawing({
  name: "git-compare",
  back: [
    line("M5.6 9v5.2a3.6 3.6 0 0 0 3.6 3.6h2.6M9.6 15.2l2.6 2.6-2.6 2.6M18.4 15V9.8a3.6 3.6 0 0 0-3.6-3.6h-2.6M14.4 8.8l-2.6-2.6 2.6-2.6", 2.8),
  ],
  front: [
    ...moving("from", [
      circle(5.6, 5.4, 3.6),
    ]),
    ...moving("to", [
      circle(18.4, 18.6, 3.6),
    ]),
  ],
});

export const GripHorizontalIcon = /* @__PURE__ */ defineDrawing({
  name: "grip-horizontal",
  back: [
    circle(4.6, 16, 2.4),
    circle(12, 16, 2.4),
    circle(19.4, 16, 2.4),
  ],
  front: [
    circle(4.6, 8, 2.4),
    circle(12, 8, 2.4),
    circle(19.4, 8, 2.4),
  ],
});

export const GripVerticalIcon = /* @__PURE__ */ defineDrawing({
  name: "grip-vertical",
  back: [
    ...moving("right", [
      circle(16, 4.6, 2.4),
      circle(16, 12, 2.4),
      circle(16, 19.4, 2.4),
    ]),
  ],
  front: [
    ...moving("left", [
      circle(8, 4.6, 2.4),
      circle(8, 12, 2.4),
      circle(8, 19.4, 2.4),
    ]),
  ],
});

export const HierarchyIcon = /* @__PURE__ */ defineDrawing({
  name: "hierarchy",
  back: [
    line("M12 6v6M5.8 17V12h12.4v5", 3),
  ],
  front: [
    ...moving("node-1", [
      rect(7.8, 1.6, 8.4, 7.2, 2.6),
    ]),
    ...moving("node-2", [
      circle(5.8, 18.4, 3.8),
    ]),
    ...moving("node-3", [
      circle(18.2, 18.4, 3.8),
    ]),
  ],
});

export const LinkIcon = /* @__PURE__ */ defineDrawing({
  name: "link",
  back: [
    line("M5.4 8.4h4.6a3.6 3.6 0 0 1 0 7.2h-4.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
  ],
  front: [
    line("M14 8.4h4.6a3.6 3.6 0 0 1 0 7.2h-4.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
  ],
});

export const LinkPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "link-plus",
  back: [
    line("M5.4 8.4h4.6a3.6 3.6 0 0 1 0 7.2h-4.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
  ],
  front: [
    line("M14 8.4h4.6a3.6 3.6 0 0 1 0 7.2h-4.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
  ],
  badge: { sign: "M17.6 14.4v6.4M14.4 17.6h6.4" },
});

export const MenuIcon = /* @__PURE__ */ defineDrawing({
  name: "menu",
  front: [
    ...moving("line-1", [
      line("M4 5.8h16", 3.4),
    ]),
    ...moving("line-2", [
      line("M4 12h16", 3.4),
    ]),
    ...moving("line-3", [
      line("M4 18.2h16", 3.4),
    ]),
  ],
});

export const MinusIcon = /* @__PURE__ */ defineDrawing({
  name: "minus",
  front: [
    line("M4.6 12h14.8", 4.2),
  ],
});

export const PaperclipIcon = /* @__PURE__ */ defineDrawing({
  name: "paperclip",
  back: [
    rect(2, 4, 14.6, 18, 4.4),
  ],
  front: [
    line("M19.8 6.6v10.2a4.6 4.6 0 0 1-9.2 0V6.2a3 3 0 0 1 6 0v10", 2.6),
  ],
});

export const PinOutlineIcon = /* @__PURE__ */ defineDrawing({
  name: "pin-outline",
  back: [
    ...moving("needle", [
      rect(10.3, 14, 3.4, 9.6, 1.7, "rotate(45 12 12)"),
    ]),
  ],
  front: [
    ...moving("head", [
      rect(6.2, 1, 11.6, 5.8, 2.9, "rotate(45 12 12)"),
      path("M12 17.6C9.52 17.6 4.14 18.53 4.18 14.89C4.2 13.21 6.74 12.52 7.47 11.41C8.28 10.19 7.92 8.56 8.41 7.24C9.14 5.25 11.37 5.46 13.1 5.5C16.58 5.58 15.3 9.25 16.43 11.25C17.12 12.47 19.8 13.15 19.82 14.89C19.86 18.53 14.48 17.6 12 17.6Z", "rotate(45 12 12)"),
    ]),
  ],
  hole: [
    path("M10.8 6h2.4l.7 6.4q2.2 1 2.9 2.6H7.2q.7-1.6 2.9-2.6Z", "rotate(45 12 12)"),
  ],
});

export const PlusIcon = /* @__PURE__ */ defineDrawing({
  name: "plus",
  front: [
    ...moving("cross", [
      line("M12 4.4v15.2M4.4 12h15.2", 4.2),
    ]),
  ],
});

export const ProgressIcon = /* @__PURE__ */ defineDrawing({
  name: "progress",
  back: [
    line("M12 3.5999999999999996a8.4 8.4 0 1 1-.01 0Z", 4),
  ],
  front: [
    line("M12 3.4a8.6 8.6 0 0 1 0 17.2", 4),
  ],
});

export const QuoteIcon = /* @__PURE__ */ defineDrawing({
  name: "quote",
  front: [
    ...moving("quote-1", [
      path("M10.49 14.35C9.82 16.62 8.01 18.05 5.76 18.63C5.1 18.8 4.21 19.02 3.62 18.53C3.42 18.36 3.01 17.67 3.2 17.4C3.32 17.23 3.88 17.08 4.07 16.97C4.87 16.53 6.73 15.35 6.41 14.22C6.11 13.18 4.28 13.8 3.57 13.16C2.67 12.36 3 10.55 3 9.44C3 8.57 2.82 7.46 3.07 6.62C3.22 6.14 3.58 5.74 4.04 5.54C4.78 5.22 5.88 5.4 6.68 5.4C7.84 5.4 9.72 5.05 10.48 6.12C11.06 6.92 10.8 8.4 10.8 9.36C10.8 11.01 10.96 12.74 10.49 14.35Z"),
    ]),
    ...moving("quote-2", [
      path("M20.69 14.35C20.02 16.62 18.21 18.05 15.96 18.63C15.3 18.8 14.41 19.02 13.82 18.53C13.62 18.36 13.21 17.67 13.4 17.4C13.52 17.23 14.08 17.08 14.27 16.97C15.07 16.53 16.93 15.35 16.61 14.22C16.31 13.19 14.48 13.8 13.77 13.16C12.87 12.36 13.2 10.55 13.2 9.44C13.2 8.57 13.02 7.46 13.27 6.62C13.42 6.14 13.78 5.74 14.24 5.54C14.98 5.22 16.08 5.4 16.88 5.4C18.04 5.4 19.92 5.05 20.68 6.12C21.26 6.92 21 8.4 21 9.36C21 11.01 21.16 12.74 20.69 14.35Z"),
    ]),
  ],
});

export const RouteIcon = /* @__PURE__ */ defineDrawing({
  name: "route",
  back: [
    line("M8 18.4h8a3.2 3.2 0 0 0 0-6.4H8a3.2 3.2 0 0 1 0-6.4h8", 3.2),
  ],
  front: [
    ...moving("start", [
      circle(5.2, 18.4, 3.6),
    ]),
    ...moving("end", [
      circle(18.8, 5.6, 3.6),
    ]),
  ],
});

export const ScaleIcon = /* @__PURE__ */ defineDrawing({
  name: "scale",
  back: [
    line("M1.8 13.4l3-7.2 3.8 7.2M15.4 13.4l3.8-7.2 3 7.2", 1.8),
  ],
  front: [
    ...moving("stand", [
      line("M12 3.6v16M7.6 20.4h8.8", 2.8),
    ]),
    ...moving("beam", [
      line("M4.8 6.2h14.4", 2.8),
      path("M5.2 17.8C4.17 17.8 3.11 17.55 2.32 16.86C1.63 16.25 -0.01 13.52 1.87 13.4C3.34 13.31 4.85 13.4 6.32 13.4C7.04 13.4 8.43 13.14 9.03 13.58C9.53 13.95 9.42 14.52 9.25 15.02C8.62 16.85 7.1 17.79 5.2 17.8Z"),
      path("M18.8 17.8C17.77 17.8 16.71 17.55 15.92 16.86C15.23 16.25 13.59 13.52 15.47 13.4C16.95 13.31 18.46 13.4 19.93 13.4C20.65 13.4 22.03 13.14 22.63 13.58C23.13 13.95 23.02 14.52 22.85 15.02C22.22 16.85 20.7 17.79 18.8 17.8Z"),
    ]),
  ],
});

export const SchemaIcon = /* @__PURE__ */ defineDrawing({
  name: "schema",
  back: [
    line("M6.7 6v12M6.7 5.7h8.5a2.8 2.8 0 0 1 2.8 2.8V18M8 18.3h8", 2.6),
  ],
  front: [
    ...moving("node-1", [
      rect(2.4, 2, 8.6, 7.4, 2.4),
    ]),
    ...moving("node-2", [
      rect(2.4, 14.6, 8.6, 7.4, 2.4),
    ]),
    ...moving("node-3", [
      rect(13.6, 14.6, 8.6, 7.4, 2.4),
    ]),
  ],
});

export const ScissorsIcon = /* @__PURE__ */ defineDrawing({
  name: "scissors",
  back: [
    line("M6 14.8a3 3 0 1 1-.01 0ZM8.6 15.4l11.2-11", 3),
  ],
  front: [
    line("M6 3.2a3 3 0 1 1-.01 0ZM8.6 8.6l11.2 11", 3),
  ],
});

export const ShareIcon = /* @__PURE__ */ defineDrawing({
  name: "share",
  back: [
    line("M5.2 12l13.4-7.4M5.2 12l13.4 7.4", 4.2),
  ],
  front: [
    ...moving("node-1", [
      circle(5.2, 12, 3.4),
    ]),
    ...moving("node-2", [
      circle(18.6, 4.6, 3.4),
    ]),
    ...moving("node-3", [
      circle(18.6, 19.4, 3.4),
    ]),
  ],
});

export const SlidersIcon = /* @__PURE__ */ defineDrawing({
  name: "sliders",
  back: [
    ...moving("rails", [
      line("M3.4 6.8h17.2M3.4 17.2h17.2", 3.4),
    ]),
  ],
  front: [
    ...moving("knob-a", [
      circle(15.2, 6.8, 4),
    ]),
    ...moving("knob-b", [
      circle(8.8, 17.2, 4),
    ]),
  ],
});

export const SnowflakeIcon = /* @__PURE__ */ defineDrawing({
  name: "snowflake",
  front: [
    line("M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.4 3.8L12 6.4l2.6-2.6M9.4 20.2L12 17.6l2.6 2.6", 2.7),
  ],
});

export const StarIcon = /* @__PURE__ */ defineDrawing({
  name: "star-outline",
  front: [
    path("M19.93 12.18C19.04 13.03 18.14 13.83 18.01 15.16C17.88 16.56 19.7 20.32 17.97 21.07C17.16 21.42 16.27 20.72 15.58 20.35C14.45 19.73 13.21 18.82 11.88 18.87C10.31 18.93 7.23 21.92 5.81 20.95C4.34 19.93 6.38 15.76 5.76 14.22C5.23 12.9 0.57 10.03 2.34 8.55C2.8 8.17 3.5 8.16 4.06 8.07C5.4 7.87 7.12 7.86 8.23 7.03C9.68 5.94 9.86 2.45 12.13 2.61C14.24 2.76 14.36 6.05 15.87 7.1C17.43 8.19 19.57 7.67 21.28 8.33C23.54 9.22 20.79 11.38 19.93 12.18Z"),
  ],
  hole: [
    path("M10.6 2.9Q12 .4 13.4 2.9L15.5 7.4L20.8 8.2Q23.4 8.8 21.5 10.7L17.7 14.3L18.7 19.4Q19 22.1 16.6 20.9L12 18.4L7.4 20.9Q5 22.1 5.3 19.4L6.3 14.3L2.5 10.7Q.6 8.8 3.2 8.2L8.5 7.4Z", "translate(12 12.4) scale(.5) translate(-12 -12.4)"),
  ],
});

export const SubtaskIcon = /* @__PURE__ */ defineDrawing({
  name: "subtask",
  back: [
    line("M5.6 7v7.4a3 3 0 0 0 3 3H13", 3),
  ],
  front: [
    ...moving("parent", [
      rect(2.2, 2, 11, 7, 2.6),
    ]),
    ...moving("child", [
      rect(10.6, 12.6, 11.4, 9.4, 3.2),
    ]),
  ],
});

export const TargetArrowIcon = /* @__PURE__ */ defineDrawing({
  name: "target-arrow",
  back: [
    line("M11 4.800000000000001a8.2 8.2 0 1 1-.01 0Z", 3.8),
  ],
  front: [
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(10.4 13.6) rotate(135) scale(1.15)"),
    line("M13.6 10.4L20.4 3.6", 3.2),
  ],
});

export const TargetIcon = /* @__PURE__ */ defineDrawing({
  name: "target",
  back: [
    circle(12, 12, 7),
  ],
  front: [
    ...moving("ring", [
      line("M12 3a9 9 0 1 1-.01 0Z", 3),
    ]),
    ...moving("core", [
      circle(12, 12, 3.4),
    ]),
  ],
});

export const TimelineIcon = /* @__PURE__ */ defineDrawing({
  name: "timeline",
  front: [
    ...moving("line", [
      line("M3.8 17.6l5.4-7.2 5.6 4.4 5.4-8.2", 2.4),
    ]),
    ...moving("point-1", [
      circle(3.8, 17.6, 2.8),
    ]),
    ...moving("point-2", [
      circle(9.2, 10.4, 2.8),
    ]),
    ...moving("point-3", [
      circle(14.8, 14.8, 2.8),
    ]),
    ...moving("point-4", [
      circle(20.2, 6.6, 2.8),
    ]),
  ],
});

export const TopologyIcon = /* @__PURE__ */ defineDrawing({
  name: "topology",
  back: [
    line("M12 13V3M12 13l9 6.8M12 13l-9 6.8", 3),
    circle(12, 3, 2.9),
    circle(21, 19.9, 2.9),
    circle(3, 19.9, 2.9),
  ],
  front: [
    circle(12, 13, 3.7),
  ],
});

export const UnlinkIcon = /* @__PURE__ */ defineDrawing({
  name: "unlink",
  back: [
    line("M5.2 8.4h2.6a3.6 3.6 0 0 1 0 7.2h-2.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
  ],
  front: [
    line("M16.2 8.4h2.6a3.6 3.6 0 0 1 0 7.2h-2.6a3.6 3.6 0 0 1 0-7.2Z", 3.2, "rotate(-45 12 12)"),
    ...moving("spark", [
      line("M8 2.6v2.8M2.6 8h2.8M16 21.4v-2.8M21.4 16h-2.8", 2.4),
    ]),
  ],
});

export const WandIcon = /* @__PURE__ */ defineDrawing({
  name: "wand",
  back: [
    line("M4 20l8-8", 4.2),
  ],
  front: [
    ...moving("tip", [
      line("M13.4 10.6L16 8", 4.2),
    ]),
    ...moving("spark-1", [
      circle(7, 5.2, 2),
    ]),
    ...moving("spark-2", [
      circle(19.4, 3.8, 2),
    ]),
    ...moving("spark-3", [
      circle(19.4, 16.2, 2),
    ]),
  ],
});

export const WifiIcon = /* @__PURE__ */ defineDrawing({
  name: "wifi",
  front: [
    ...moving("arc-2", [
      line("M2.6 9a13.6 13.6 0 0 1 18.8 0", 3),
    ]),
    ...moving("arc-1", [
      line("M6.2 13.2a8.4 8.4 0 0 1 11.6 0", 3),
    ]),
    ...moving("signal", [
      circle(12, 18.8, 2.8),
    ]),
  ],
});

export const WifiOffIcon = /* @__PURE__ */ defineDrawing({
  name: "wifi-off",
  front: [
    ...moving("arc-2", [
      line("M2.6 9a13.6 13.6 0 0 1 18.8 0", 3),
    ]),
    ...moving("arc-1", [
      line("M6.2 13.2a8.4 8.4 0 0 1 11.6 0", 3),
    ]),
    ...moving("signal", [
      circle(12, 18.8, 2.8),
    ]),
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M4.92 1.88l17.2 17.2M1.88 4.92l17.2 17.2", 1.5),
    ]),
  ],
});

// --- issue-2 icons ---
export const ActivityIcon = /* @__PURE__ */ defineDrawing({
  name: "activity",
  front: [
    ...moving("pulse", [
      line("M2.6 12.4h4.6l2.6-7.6 4.4 14.4 2.4-6.8h4.8", 3.4),
    ]),
  ],
});

export const CheckCheckIcon = /* @__PURE__ */ defineDrawing({
  name: "check-check",
  front: [
    ...moving("tick-1", [
      line("M2 12.8l4.4 4.4L14 8.8", 3.8),
    ]),
    ...moving("tick-2", [
      line("M12 16.4l1.2 1.2L21.8 8", 3.8),
    ]),
  ],
});

export const CircleHelpIcon = /* @__PURE__ */ defineDrawing({
  name: "circle-help",
  front: [
    circle(12, 12, 10.2),
  ],
  mark: [
    line("M8.9 9.6a3.1 3.1 0 1 1 4.7 2.6c-1.1.7-1.6 1.2-1.6 2.4", 2.7),
    circle(12, 18, 1.6),
  ],
});

export const EqualIcon = /* @__PURE__ */ defineDrawing({
  name: "equal",
  front: [
    line("M4.6 8.6h14.8", 4.2),
    line("M4.6 15.4h14.8", 4.2),
  ],
});

export const StopIcon = /* @__PURE__ */ defineDrawing({
  name: "stop",
  front: [
    rect(3.4, 3.4, 17.2, 17.2, 5),
  ],
});

export const ToggleIcon = /* @__PURE__ */ defineDrawing({
  name: "toggle",
  front: [
    ...moving("track", [
      rect(1.4, 5.4, 21.2, 13.2, 6.6),
    ]),
  ],
  hole: [
    ...moving("knob", [
      circle(16.2, 12, 3.6),
    ]),
  ],
});

export const FlagCheckeredIcon = /* @__PURE__ */ defineDrawing({
  name: "flag-checkered",
  front: [
    line("M4.4 2.8v18.4", 2.8),
    path("M5 3.4H19.6Q22 3.4 22 5.8V12.6Q22 15 19.6 15H5Z"),
  ],
  mark: [
    rect(7.2, 4.9, 4.27, 4.3, 0.6),
    rect(15.47, 4.9, 4.27, 4.3, 0.6),
    rect(11.33, 9.2, 4.27, 4.3, 0.6),
  ],
});

export const FlagPennantIcon = /* @__PURE__ */ defineDrawing({
  name: "flag-pennant",
  front: [
    line("M4.4 2.8v18.4", 2.8),
    path("M5 3.4L20.6 7.9Q22.4 8.7 20.6 9.5L5 14.6Z"),
  ],
});

export const FlagSwallowtailIcon = /* @__PURE__ */ defineDrawing({
  name: "flag-swallowtail",
  front: [
    line("M4.4 2.8v18.4", 2.8),
    path("M5 3.4H20.4Q22.4 3.4 21.6 4.9L18.8 9.2L21.6 13.5Q22.4 15 20.4 15H5Z"),
  ],
});

export const FlagOffIcon = /* @__PURE__ */ defineDrawing({
  ...FlagIcon,
  name: "flag-off",
  front: [
    ...FlagIcon.front,
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M4.92 1.88l17.2 17.2M1.88 4.92l17.2 17.2", 1.5),
    ]),
  ],
});

const solid = (d: string, width = 2) => [path(d), line(d, width)];

export const ChartPieIcon = /* @__PURE__ */ defineDrawing({
  name: "chart-pie",
  front: [
    ...solid("M9.4 13.8V6.4A7.4 7.4 0 1 0 16.8 13.8Z"),
    ...moving("slice", solid("M13 10.2V2.8A7.4 7.4 0 0 1 20.4 10.2Z")),
  ],
});

export const CircleSegmentsIcon = /* @__PURE__ */ defineDrawing({
  name: "circle-segments",
  front: [
    ...moving("tr", solid("M14.2 9.8V3.27A9 9 0 0 1 20.73 9.8Z")),
    ...moving("tl", solid("M9.8 9.8H3.27A9 9 0 0 1 9.8 3.27Z")),
    ...moving("bl", solid("M9.8 14.2V20.73A9 9 0 0 1 3.27 14.2Z")),
    ...moving("br", solid("M14.2 14.2H20.73A9 9 0 0 1 14.2 20.73Z")),
  ],
});

export const VennIcon = /* @__PURE__ */ defineDrawing({
  name: "venn",
  front: [
    ...moving("a", [circle(8.4, 12, 6.8)]),
    ...moving("b", [circle(15.6, 12, 6.8)]),
  ],
  mark: [
    path("M12 6.1A6.8 6.8 0 0 0 12 17.9A6.8 6.8 0 0 0 12 6.1Z"),
  ],
});

export const DiceIcon = /* @__PURE__ */ defineDrawing({
  name: "dice",
  front: [
    rect(2.6, 2.6, 18.8, 18.8, 4.8),
  ],
  mark: [
    circle(8, 8, 1.9),
    circle(12, 12, 1.9),
    circle(16, 16, 1.9),
  ],
});

export const SamplingIcon = /* @__PURE__ */ defineDrawing({
  name: "sampling",
  front: [
    ...moving("pick-1", [circle(5.5, 5.5, 3)]),
    ...moving("pick-2", [circle(18.5, 12, 3)]),
    ...moving("pick-3", [circle(12, 18.5, 3)]),
    circle(12, 5.5, 1.4),
    circle(18.5, 5.5, 1.4),
    circle(5.5, 12, 1.4),
    circle(12, 12, 1.4),
    circle(5.5, 18.5, 1.4),
    circle(18.5, 18.5, 1.4),
  ],
});

export const CreditCardIcon = /* @__PURE__ */ defineDrawing({
  name: "credit-card",
  front: [
    rect(1.8, 4.2, 20.4, 15.6, 4),
  ],
  mark: [
    line("M1.8 10H22.2", 2.6),
    line("M5.8 15.4h4", 2),
  ],
});

export const ReceiptIcon = /* @__PURE__ */ defineDrawing({
  name: "receipt",
  front: [
    path("M5 4.4Q5 2.4 7 2.4H17Q19 2.4 19 4.4V21.4L16 19.4L13 21.4L10 19.4L7.4 21.4L5 19.8Z"),
  ],
  mark: [
    line("M8.6 7.4h6.8M8.6 11.2h6.8M8.6 15h3.6", 1.9),
  ],
});

export const BanknoteIcon = /* @__PURE__ */ defineDrawing({
  name: "banknote",
  front: [
    rect(1.8, 5.4, 20.4, 13.2, 4),
  ],
  mark: [
    circle(12, 12, 3.2),
    circle(5.8, 12, 1.1),
    circle(18.2, 12, 1.1),
  ],
});

export const PercentIcon = /* @__PURE__ */ defineDrawing({
  name: "percent",
  front: [
    circle(6.4, 6.4, 4),
    circle(17.6, 17.6, 4),
    line("M18.8 5.2L5.2 18.8", 3),
  ],
  mark: [
    circle(6.4, 6.4, 1.5),
    circle(17.6, 17.6, 1.5),
  ],
});

export const GitMergeIcon = /* @__PURE__ */ defineDrawing({
  name: "git-merge",
  front: [
    ...moving("trunk", [
      line("M5.8 21.4V9.4", 2.8),
    ]),
    ...moving("branch", [
      line("M5.8 9.4c.8 5.3 5 9 8.3 9", 2.8),
    ]),
    ...moving("top", [
      circle(5.8, 5.4, 3.9),
    ]),
    ...moving("merged", [
      circle(18, 18.4, 3.9),
    ]),
  ],
});
