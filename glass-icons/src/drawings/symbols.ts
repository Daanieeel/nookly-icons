/// Everyday symbols: add, close, done, menus, links and diagrams.

import { defineDrawing } from "../drawing.ts";
import { circle, path, rect, turned, moving, line } from "../geometry.ts";
import { PIN_HEAD, PIN_NEEDLE, PLUS, STAR, badged, struck, SLATE, LIME, BERRY, BLUE, DISC, drawn, ORANGE, GRAPE, TEAL } from "./shapes.ts";
import { FlagIcon } from "./interface.ts";
import { drawing, head, ring, stroke, symbol } from "./symbol.ts";

export const CheckIcon = /* @__PURE__ */ symbol(
  "check",
  moving("tick", [stroke("M4.4 12.6l5 5L19.8 7", 4.2)]),
);
export const PlusIcon = /* @__PURE__ */ symbol(
  "plus",
  moving("cross", [stroke("M12 4.4v15.2M4.4 12h15.2", 4.2)]),
);
export const MinusIcon = /* @__PURE__ */ symbol("minus", [stroke("M4.6 12h14.8", 4.2)]);
export const CloseIcon = /* @__PURE__ */ symbol(
  "close",
  moving("cross", [stroke("M6 6l12 12M18 6L6 18", 4.2)]),
);

export const DotsIcon = /* @__PURE__ */ symbol(
  "dots",
  [4.4, 12, 19.6].flatMap((x, at) => moving(`dot-${at + 1}`, [circle(x, 12, 2.6)])),
);
export const DotsVerticalIcon = /* @__PURE__ */ symbol(
  "dots-vertical",
  [4.4, 12, 19.6].flatMap((y, at) => moving(`dot-${at + 1}`, [circle(12, y, 2.6)])),
);

// Two rows of dots: the one that leads in front, the other behind.
export const GripVerticalIcon = /* @__PURE__ */ symbol(
  "grip-vertical",
  moving(
    "left",
    [4.6, 12, 19.4].map((y) => circle(8, y, 2.4)),
  ),
  {
    back: moving(
      "right",
      [4.6, 12, 19.4].map((y) => circle(16, y, 2.4)),
    ),
  },
);
export const GripHorizontalIcon = /* @__PURE__ */ symbol(
  "grip-horizontal",
  [4.6, 12, 19.4].map((x) => circle(x, 8, 2.4)),
  { back: [4.6, 12, 19.4].map((x) => circle(x, 16, 2.4)) },
);

const RING = ring(12, 12, 8.4);

export const BanIcon = /* @__PURE__ */ symbol("ban", [
  stroke(RING, 3.6),
  stroke("M6.4 6.4l11.2 11.2", 3.6),
]);
export const DotIcon = /* @__PURE__ */ symbol("dot", [circle(12, 12, 10)]);
export const CircleDotIcon = /* @__PURE__ */ symbol("circle-dot", [
  ...moving("ring", [stroke(RING, 3.2)]),
  ...moving("core", [circle(12, 12, 3.8)]),
]);
export const CircleDashedIcon = /* @__PURE__ */ symbol("circle-dashed", [
  stroke(
    "M10 3.8a8.4 8.4 0 0 1 4 0M17.8 6a8.4 8.4 0 0 1 2.2 3.2M20.2 13.6a8.4 8.4 0 0 1-1.8 3.6M14.8 19.9a8.4 8.4 0 0 1-4.1.4M6.8 18.5a8.4 8.4 0 0 1-2.4-3.2M3.6 11.4a8.4 8.4 0 0 1 1.3-4M6.8 5.4l.3-.2",
    3.4,
  ),
]);
export const CircleOffIcon = /* @__PURE__ */ defineDrawing(
  struck("circle-off", drawing("circle-off", [stroke(RING, 3.4)])),
);
export const TargetIcon = /* @__PURE__ */ symbol(
  "target",
  [...moving("ring", [stroke(ring(12, 12, 9), 3)]), ...moving("core", [circle(12, 12, 3.4)])],
  { back: [circle(12, 12, 7)] },
);
export const TargetArrowIcon = /* @__PURE__ */ symbol(
  "target-arrow",
  [head(10.4, 13.6, 135, 1.15), stroke("M13.6 10.4L20.4 3.6", 3.2)],
  { back: [stroke(ring(11, 13, 8.2), 3.8)] },
);
export const ProgressIcon = /* @__PURE__ */ symbol(
  "progress",
  [stroke("M12 3.4a8.6 8.6 0 0 1 0 17.2", 4)],
  { back: [stroke(RING, 4)] },
);
export const StarIcon = /* @__PURE__ */ symbol("star-outline", [STAR], {
  hole: turned("translate(12 12.4) scale(.5) translate(-12 -12.4)", [STAR]),
});
export const PinOutlineIcon = /* @__PURE__ */ symbol("pin-outline", PIN_HEAD, {
  back: PIN_NEEDLE,
  hole: turned("rotate(45 12 12)", [path("M10.8 6h2.4l.7 6.4q2.2 1 2.9 2.6H7.2q.7-1.6 2.9-2.6Z")]),
});

// A chain link lying flat, from `x` to the right. Two of them, turned, make a chain.
const chain = (x: number, length: number) =>
  turned("rotate(-45 12 12)", [
    stroke(`M${x} 8.4h${length}a3.6 3.6 0 0 1 0 7.2h-${length}a3.6 3.6 0 0 1 0-7.2Z`, 3.2),
  ]);
const LINK = drawing("link", chain(14, 4.6), { back: chain(5.4, 4.6) });

export const LinkIcon = /* @__PURE__ */ defineDrawing(LINK);
export const LinkPlusIcon = /* @__PURE__ */ defineDrawing(badged("link-plus", LINK, PLUS));
export const UnlinkIcon = /* @__PURE__ */ symbol(
  "unlink",
  [
    ...chain(16.2, 2.6),
    ...moving("spark", [stroke("M8 2.6v2.8M2.6 8h2.8M16 21.4v-2.8M21.4 16h-2.8", 2.4)]),
  ],
  { back: chain(5.2, 2.6) },
);
export const AtIcon = /* @__PURE__ */ symbol("at", [circle(12, 12, 10.8)], {
  mark: [
    stroke(
      "M12 8.8a3.2 3.2 0 1 0 .01 0M15.2 9v4.2a1.8 1.8 0 0 0 3.6 0V12a6.8 6.8 0 1 0-3.2 5.8",
      1.9,
    ),
  ],
});
export const CommandIcon = /* @__PURE__ */ symbol("command", [
  stroke(
    "M9 6.4v11.2A2.6 2.6 0 1 1 6.4 15h11.2a2.6 2.6 0 1 1-2.6 2.6V6.4A2.6 2.6 0 1 1 17.6 9H6.4A2.6 2.6 0 1 1 9 6.4Z",
    2.8,
  ),
]);
export const ShareIcon = /* @__PURE__ */ symbol(
  "share",
  [
    ...moving("node-1", [circle(5.2, 12, 3.4)]),
    ...moving("node-2", [circle(18.6, 4.6, 3.4)]),
    ...moving("node-3", [circle(18.6, 19.4, 3.4)]),
  ],
  { back: [stroke("M5.2 12l13.4-7.4M5.2 12l13.4 7.4", 4.2)] },
);
export const GitCompareIcon = /* @__PURE__ */ symbol(
  "git-compare",
  [...moving("from", [circle(5.6, 5.4, 3.6)]), ...moving("to", [circle(18.4, 18.6, 3.6)])],
  {
    back: [
      stroke(
        "M5.6 9v5.2a3.6 3.6 0 0 0 3.6 3.6h2.6M9.6 15.2l2.6 2.6-2.6 2.6M18.4 15V9.8a3.6 3.6 0 0 0-3.6-3.6h-2.6M14.4 8.8l-2.6-2.6 2.6-2.6",
        2.8,
      ),
    ],
  },
);
// A branch joining the main line.
export const GitMergeIcon = /* @__PURE__ */ symbol("git-merge", [
  ...moving("trunk", [line("M5.8 21.4V9.4", 2.8)]),
  ...moving("branch", [line("M5.8 9.4c.8 5.3 5 9 8.3 9", 2.8)]),
  ...moving("top", [circle(5.8, 5.4, 3.9)]),
  ...moving("merged", [circle(18, 18.4, 3.9)]),
]);
export const HierarchyIcon = /* @__PURE__ */ symbol(
  "hierarchy",
  [
    ...moving("node-1", [rect(7.8, 1.6, 8.4, 7.2, 2.6)]),
    ...moving("node-2", [circle(5.8, 18.4, 3.8)]),
    ...moving("node-3", [circle(18.2, 18.4, 3.8)]),
  ],
  { back: [stroke("M12 6v6M5.8 17V12h12.4v5", 3)] },
);
export const BinaryTreeIcon = /* @__PURE__ */ symbol("binary-tree", [
  ...moving("branches", [
    stroke("M12 4.6L6.8 12.4M12 4.6l5.4 7.8M6.8 12.4l-3 7.4M6.8 12.4l3.4 7.4", 2.2),
  ]),
  ...moving("node-1", [circle(12, 4.6, 3.2)]),
  ...moving("node-2", [circle(6.8, 12.4, 2.8)]),
  ...moving("node-3", [circle(17.4, 12.4, 2.8)]),
  ...moving("node-4", [circle(3.8, 19.8, 2.6)]),
  ...moving("node-5", [circle(10.2, 19.8, 2.6)]),
]);
export const SchemaIcon = /* @__PURE__ */ symbol(
  "schema",
  [
    ...moving("node-1", [rect(2.4, 2, 8.6, 7.4, 2.4)]),
    ...moving("node-2", [rect(2.4, 14.6, 8.6, 7.4, 2.4)]),
    ...moving("node-3", [rect(13.6, 14.6, 8.6, 7.4, 2.4)]),
  ],
  { back: [stroke("M6.7 6v12M6.7 5.7h8.5a2.8 2.8 0 0 1 2.8 2.8V18M8 18.3h8", 2.6)] },
);
export const TopologyIcon = /* @__PURE__ */ symbol("topology", [circle(12, 13, 3.7)], {
  back: [
    stroke("M12 13V3M12 13l9 6.8M12 13l-9 6.8", 3),
    circle(12, 3, 2.9),
    circle(21, 19.9, 2.9),
    circle(3, 19.9, 2.9),
  ],
});
export const TimelineIcon = /* @__PURE__ */ symbol("timeline", [
  ...moving("line", [stroke("M3.8 17.6l5.4-7.2 5.6 4.4 5.4-8.2", 2.4)]),
  ...moving("point-1", [circle(3.8, 17.6, 2.8)]),
  ...moving("point-2", [circle(9.2, 10.4, 2.8)]),
  ...moving("point-3", [circle(14.8, 14.8, 2.8)]),
  ...moving("point-4", [circle(20.2, 6.6, 2.8)]),
]);
export const SubtaskIcon = /* @__PURE__ */ symbol(
  "subtask",
  [
    ...moving("parent", [rect(2.2, 2, 11, 7, 2.6)]),
    ...moving("child", [rect(10.6, 12.6, 11.4, 9.4, 3.2)]),
  ],
  { back: [stroke("M5.6 7v7.4a3 3 0 0 0 3 3H13", 3)] },
);
export const RouteIcon = /* @__PURE__ */ symbol(
  "route",
  [...moving("start", [circle(5.2, 18.4, 3.6)]), ...moving("end", [circle(18.8, 5.6, 3.6)])],
  { back: [stroke("M8 18.4h8a3.2 3.2 0 0 0 0-6.4H8a3.2 3.2 0 0 1 0-6.4h8", 3.2)] },
);
export const SlidersIcon = /* @__PURE__ */ symbol(
  "sliders",
  [...moving("knob-a", [circle(15.2, 6.8, 4)]), ...moving("knob-b", [circle(8.8, 17.2, 4)])],
  { back: moving("rails", [stroke("M3.4 6.8h17.2M3.4 17.2h17.2", 3.4)]) },
);
export const FingerprintIcon = /* @__PURE__ */ symbol(
  "fingerprint",
  [stroke("M8 19.8V12a4 4 0 0 1 8 0v2c0 2.2.3 3.8 1 5.4M12 12.2v3c0 2.2.4 3.8 1.2 5.4", 2.5)],
  { back: [stroke("M4.4 8a8.6 8.6 0 0 1 15.2 0M3.8 15.4V12M20.2 12v3.4", 2.5)] },
);
const WIFI = drawing("wifi", [
  ...moving("arc-2", [stroke("M2.6 9a13.6 13.6 0 0 1 18.8 0", 3)]),
  ...moving("arc-1", [stroke("M6.2 13.2a8.4 8.4 0 0 1 11.6 0", 3)]),
  ...moving("signal", [circle(12, 18.8, 2.8)]),
]);

export const WifiIcon = /* @__PURE__ */ defineDrawing(WIFI);
export const WifiOffIcon = /* @__PURE__ */ defineDrawing(struck("wifi-off", WIFI));
export const MenuIcon = /* @__PURE__ */ symbol("menu", [
  ...moving("line-1", [stroke("M4 5.8h16", 3.4)]),
  ...moving("line-2", [stroke("M4 12h16", 3.4)]),
  ...moving("line-3", [stroke("M4 18.2h16", 3.4)]),
]);
export const ScaleIcon = /* @__PURE__ */ symbol(
  "scale",
  [
    ...moving("stand", [stroke("M12 3.6v16M7.6 20.4h8.8", 2.8)]),
    ...moving("beam", [stroke("M4.8 6.2h14.4", 2.8)]),
    ...moving("beam", [
      path("M.8 13.4h8.8q-.5 4.4-4.4 4.4T.8 13.4Z"),
      path("M14.4 13.4h8.8q-.5 4.4-4.4 4.4t-4.4-4.4Z"),
    ]),
  ],
  { back: [stroke("M1.8 13.4l3-7.2 3.8 7.2M15.4 13.4l3.8-7.2 3 7.2", 1.8)] },
);
export const SnowflakeIcon = /* @__PURE__ */ symbol("snowflake", [
  stroke(
    "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.4 3.8L12 6.4l2.6-2.6M9.4 20.2L12 17.6l2.6 2.6",
    2.7,
  ),
]);
export const BikeIcon = /* @__PURE__ */ symbol(
  "bike",
  [stroke("M5.6 16l4-6.6h5.8l3 6.6M9.6 9.4l2.6 6.6M7.6 6h3M15.4 9.4L14 5h3", 2.5)],
  { back: [circle(5.6, 16, 5), circle(18.4, 16, 5)] },
);
export const ScissorsIcon = /* @__PURE__ */ symbol(
  "scissors",
  [stroke(`${ring(6, 6.2, 3)}M8.6 8.6l11.2 11`, 3)],
  { back: [stroke(`${ring(6, 17.8, 3)}M8.6 15.4l11.2-11`, 3)] },
);
export const WandIcon = /* @__PURE__ */ symbol(
  "wand",
  [
    ...moving("tip", [stroke("M13.4 10.6L16 8", 4.2)]),
    ...moving("spark-1", [circle(7, 5.2, 2)]),
    ...moving("spark-2", [circle(19.4, 3.8, 2)]),
    ...moving("spark-3", [circle(19.4, 16.2, 2)]),
  ],
  { back: [stroke("M4 20l8-8", 4.2)] },
);
export const PaperclipIcon = /* @__PURE__ */ symbol(
  "paperclip",
  [stroke("M19.8 6.6v10.2a4.6 4.6 0 0 1-9.2 0V6.2a3 3 0 0 1 6 0v10", 2.6)],
  { back: [rect(2, 4, 14.6, 18, 4.4)] },
);
export const QuoteIcon = /* @__PURE__ */ symbol(
  "quote",
  [3, 13.2].flatMap((x, at) =>
    moving(`quote-${at + 1}`, [
      path(
        `M${x} 7Q${x} 5.4 ${x + 1.6} 5.4h4.6q1.6 0 1.6 1.6v5.6Q${x + 7.4} 17.8 ${x + 2} 18.8Q${x + 0.2} 19 ${x + 0.2} 17.4Q${x + 3.4} 16 ${x + 3.8} 13.6H${x + 1.6}Q${x} 13.6 ${x} 12Z`,
      ),
    ]),
  ),
);

// --- issue-2 icons ---
export const ActivityIcon = /* @__PURE__ */ defineDrawing(
  drawn("activity", LIME, {
    front: moving("pulse", [stroke("M2.6 12.4h4.6l2.6-7.6 4.4 14.4 2.4-6.8h4.8", 3.4)]),
  }),
);

export const CheckCheckIcon = /* @__PURE__ */ defineDrawing(
  drawn("check-check", LIME, {
    front: [
      ...moving("tick-1", [stroke("M2 12.8l4.4 4.4L14 8.8", 3.8)]),
      ...moving("tick-2", [stroke("M12 16.4l1.2 1.2L21.8 8", 3.8)]),
    ],
  }),
);

export const CircleHelpIcon = /* @__PURE__ */ defineDrawing(
  drawn("circle-help", BLUE, {
    front: DISC,
    mark: [line("M8.9 9.6a3.1 3.1 0 1 1 4.7 2.6c-1.1.7-1.6 1.2-1.6 2.4", 2.7), circle(12, 18, 1.6)],
  }),
);

export const EqualIcon = /* @__PURE__ */ defineDrawing(
  drawn("equal", SLATE, {
    front: [stroke("M4.6 8.6h14.8", 4.2), stroke("M4.6 15.4h14.8", 4.2)],
  }),
);

export const StopIcon = /* @__PURE__ */ defineDrawing(
  drawn("stop", BERRY, {
    front: [rect(3.4, 3.4, 17.2, 17.2, 5)],
    shine: [path("M5.6 9.6C5.7 7.6 6.8 6.1 8.8 5.7")],
  }),
);

export const ToggleIcon = /* @__PURE__ */ defineDrawing(
  drawn("toggle", LIME, {
    front: moving("track", [rect(1.4, 5.4, 21.2, 13.2, 6.6)]),
    hole: moving("knob", [circle(16.2, 12, 3.6)]),
    shine: moving("track", [path("M4.2 10C4.4 8.6 5.2 7.9 6.6 7.8")]),
  }),
);

export const FlagCheckeredIcon = /* @__PURE__ */ defineDrawing(
  drawn("flag-checkered", SLATE, {
    front: [line("M4.4 2.8v18.4", 2.8), path("M5 3.4H19.6Q22 3.4 22 5.8V12.6Q22 15 19.6 15H5Z")],
    mark: [
      rect(7.2, 4.9, 4.27, 4.3, 0.6),
      rect(15.47, 4.9, 4.27, 4.3, 0.6),
      rect(11.33, 9.2, 4.27, 4.3, 0.6),
    ],
  }),
);
export const FlagPennantIcon = /* @__PURE__ */ defineDrawing(
  drawn("flag-pennant", ORANGE, { front: [line("M4.4 2.8v18.4", 2.8), path("M5 3.4L20.6 7.9Q22.4 8.7 20.6 9.5L5 14.6Z")] }),
);
export const FlagSwallowtailIcon = /* @__PURE__ */ defineDrawing(
  drawn("flag-swallowtail", BLUE, { front: [line("M4.4 2.8v18.4", 2.8), path("M5 3.4H20.4Q22.4 3.4 21.6 4.9L18.8 9.2L21.6 13.5Q22.4 15 20.4 15H5Z")] }),
);
export const FlagOffIcon = /* @__PURE__ */ defineDrawing(struck("flag-off", FlagIcon));

const solid = (d: string, width = 2) => [path(d), line(d, width)];

export const ChartPieIcon = /* @__PURE__ */ defineDrawing(
  drawn("chart-pie", BLUE, {
    front: [...solid("M9.4 13.8V6.4A7.4 7.4 0 1 0 16.8 13.8Z"), ...moving("slice", solid("M13 10.2V2.8A7.4 7.4 0 0 1 20.4 10.2Z"))],
  }),
);
export const CircleSegmentsIcon = /* @__PURE__ */ defineDrawing(
  drawn("circle-segments", TEAL, {
    front: [
      ...moving("tr", solid("M14.2 9.8V3.27A9 9 0 0 1 20.73 9.8Z")),
      ...moving("tl", solid("M9.8 9.8H3.27A9 9 0 0 1 9.8 3.27Z")),
      ...moving("bl", solid("M9.8 14.2V20.73A9 9 0 0 1 3.27 14.2Z")),
      ...moving("br", solid("M14.2 14.2H20.73A9 9 0 0 1 14.2 20.73Z")),
    ],
  }),
);
export const VennIcon = /* @__PURE__ */ defineDrawing(
  drawn("venn", GRAPE, {
    front: [...moving("a", [circle(8.4, 12, 6.8)]), ...moving("b", [circle(15.6, 12, 6.8)])],
    mark: [path("M12 6.1A6.8 6.8 0 0 0 12 17.9A6.8 6.8 0 0 0 12 6.1Z")],
  }),
);
export const DiceIcon = /* @__PURE__ */ defineDrawing(
  drawn("dice", BERRY, {
    front: [rect(2.6, 2.6, 18.8, 18.8, 4.8)],
    mark: [circle(8, 8, 1.9), circle(12, 12, 1.9), circle(16, 16, 1.9)],
  }),
);
export const SamplingIcon = /* @__PURE__ */ defineDrawing(
  drawn("sampling", LIME, {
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
  }),
);
export const CreditCardIcon = /* @__PURE__ */ defineDrawing(
  drawn("credit-card", BLUE, {
    front: [rect(1.8, 4.2, 20.4, 15.6, 4)],
    mark: [line("M1.8 10H22.2", 2.6), line("M5.8 15.4h4", 2)],
  }),
);
export const ReceiptIcon = /* @__PURE__ */ defineDrawing(
  drawn("receipt", SLATE, {
    front: [path("M5 4.4Q5 2.4 7 2.4H17Q19 2.4 19 4.4V21.4L16 19.4L13 21.4L10 19.4L7.4 21.4L5 19.8Z")],
    mark: [line("M8.6 7.4h6.8M8.6 11.2h6.8M8.6 15h3.6", 1.9)],
  }),
);
export const BanknoteIcon = /* @__PURE__ */ defineDrawing(
  drawn("banknote", LIME, {
    front: [rect(1.8, 5.4, 20.4, 13.2, 4)],
    mark: [circle(12, 12, 3.2), circle(5.8, 12, 1.1), circle(18.2, 12, 1.1)],
  }),
);

export const PercentIcon = /* @__PURE__ */ defineDrawing(
  drawn("percent", TEAL, {
    front: [circle(6.4, 6.4, 4), circle(17.6, 17.6, 4), line("M18.8 5.2L5.2 18.8", 3)],
    mark: [circle(6.4, 6.4, 1.5), circle(17.6, 17.6, 1.5)],
  }),
);
