/// Arrows, chevrons and the other symbols that point or move.

import { defineDrawing } from "../drawing.ts";
import { circle, line, moving, path, rect } from "../geometry.ts";

export const ArrowAutofitWidthIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-autofit-width",
  back: [
    rect(3, 2.4, 18, 8, 3),
  ],
  front: [
    ...moving("shaft", [
      line("M7 17h10", 3),
    ]),
    ...moving("left", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2 17) rotate(180) scale(0.85)"),
    ]),
    ...moving("right", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(22 17) rotate(0) scale(0.85)"),
    ]),
  ],
});

export const ArrowBackUpIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-back-up",
  front: [
    line("M8.6 9h6a5.2 5.2 0 0 1 0 10.4H11", 3.6),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.4 9) rotate(180) scale(1)"),
  ],
});

export const ArrowBarToLeftIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-bar-to-left",
  back: [
    rect(1.8, 3, 4.4, 18, 2.2),
  ],
  front: [
    line("M20 12h-6", 3.8),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(8.4 12) rotate(180) scale(1)"),
  ],
});

export const ArrowBarToRightIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-bar-to-right",
  back: [
    rect(17.8, 3, 4.4, 18, 2.2),
  ],
  front: [
    line("M4 12h6", 3.8),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(15.6 12) rotate(0) scale(1)"),
  ],
});

export const ArrowForwardUpIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-forward-up",
  front: [
    line("M15.4 9h-6a5.2 5.2 0 0 0 0 10.4H13", 3.6),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.6 9) rotate(0) scale(1)"),
  ],
});

export const ArrowLineDownIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-line-down",
  front: [
    line("M12 4.4V14", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 21.2) rotate(90) scale(1)"),
  ],
});

export const ArrowLineLeftIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-line-left",
  front: [
    line("M19.6 12H10", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 12) rotate(180) scale(1)"),
  ],
});

export const ArrowLineRightIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-line-right",
  front: [
    line("M4.4 12H14", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 12) rotate(0) scale(1)"),
  ],
});

export const ArrowLineUpIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-line-up",
  front: [
    line("M12 19.6V10", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 2.8) rotate(-90) scale(1)"),
  ],
});

export const ArrowUpRightIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-up-right",
  front: [
    line("M5.4 18.6L14 10", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(20 4) rotate(-45) scale(1.2)"),
  ],
});

export const ArrowsDiffIcon = /* @__PURE__ */ defineDrawing({
  name: "arrows-diff",
  front: [
    ...moving("top", [
      line("M4 7h9.6", 3.2),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 7) rotate(0) scale(0.85)"),
    ]),
    ...moving("bottom", [
      line("M20 17h-9.6", 3.2),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 17) rotate(180) scale(0.85)"),
    ]),
  ],
});

export const ArrowsMaximizeIcon = /* @__PURE__ */ defineDrawing({
  name: "arrows-maximize",
  front: [
    ...moving("ne", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 2.8) rotate(-45) scale(1.2)"),
      line("M17 7l-3.4 3.4", 3.4),
    ]),
    ...moving("sw", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 21.2) rotate(135) scale(1.2)"),
      line("M7 17l3.4-3.4", 3.4),
    ]),
  ],
});

export const ArrowsMinimizeIcon = /* @__PURE__ */ defineDrawing({
  name: "arrows-minimize",
  front: [
    ...moving("ne", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(13.4 10.6) rotate(135) scale(1.15)"),
      line("M20.4 3.6l-3 3", 3.4),
    ]),
    ...moving("sw", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(10.6 13.4) rotate(-45) scale(1.15)"),
      line("M3.6 20.4l3-3", 3.4),
    ]),
  ],
});

export const CaretDownIcon = /* @__PURE__ */ defineDrawing({
  name: "caret-down",
  front: [
    path("M12 8.4C13.25 8.4 14.51 8.4 15.76 8.4C16.68 8.4 18.33 8.1 18.86 9.05C19.57 10.34 16.92 12.47 16.12 13.37C15.15 14.45 13.57 17.01 12 17.01C10.43 17.01 8.85 14.45 7.88 13.37C7.08 12.47 4.43 10.34 5.14 9.05C5.67 8.1 7.32 8.4 8.24 8.4C9.49 8.4 10.75 8.4 12 8.4Z"),
  ],
});

export const CaretRightIcon = /* @__PURE__ */ defineDrawing({
  name: "caret-right",
  front: [
    path("M8.4 12C8.4 10.75 8.4 9.49 8.4 8.24C8.4 7.32 8.1 5.67 9.05 5.14C10.34 4.43 12.47 7.08 13.37 7.88C14.45 8.85 17.01 10.43 17.01 12C17.01 13.57 14.45 15.15 13.37 16.12C12.47 16.92 10.34 19.57 9.05 18.86C8.1 18.33 8.4 16.68 8.4 15.76C8.4 14.51 8.4 13.25 8.4 12Z"),
  ],
});

export const ChevronDownIcon = /* @__PURE__ */ defineDrawing({
  name: "chevron-down",
  front: [
    line("M5.4 8.8l6.6 6.6 6.6-6.6", 4),
  ],
});

export const ChevronLeftIcon = /* @__PURE__ */ defineDrawing({
  name: "chevron-left",
  front: [
    line("M15.2 5.4L8.6 12l6.6 6.6", 4),
  ],
});

export const ChevronRightIcon = /* @__PURE__ */ defineDrawing({
  name: "chevron-right",
  front: [
    ...moving("tip", [
      line("M8.8 5.4l6.6 6.6-6.6 6.6", 4),
    ]),
  ],
});

export const ChevronUpIcon = /* @__PURE__ */ defineDrawing({
  name: "chevron-up",
  front: [
    line("M5.4 15.2L12 8.6l6.6 6.6", 4),
  ],
});

export const ChevronsDownUpIcon = /* @__PURE__ */ defineDrawing({
  name: "chevrons-down-up",
  front: [
    ...moving("top", [line("M6.4 3.4L12 9l5.6-5.6", 3.6)]),
    ...moving("bottom", [line("M6.4 20.6L12 15l5.6 5.6", 3.6)]),
  ],
});

export const ChevronsUpDownIcon = /* @__PURE__ */ defineDrawing({
  name: "chevrons-up-down",
  front: [
    ...moving("up", [line("M6.4 9.2L12 3.6l5.6 5.6", 3.6)]),
    ...moving("down", [line("M6.4 14.8L12 20.4l5.6-5.6", 3.6)]),
  ],
});

export const DownloadIcon = /* @__PURE__ */ defineDrawing({
  name: "download",
  back: [
    ...moving("tray", [
      line("M3.8 15.8v1.4a3.4 3.4 0 0 0 3.4 3.4h9.6a3.4 3.4 0 0 0 3.4-3.4v-1.4", 3.8),
    ]),
  ],
  front: [
    ...moving("arrow", [
      line("M12 3.6v6", 4),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 16.4) rotate(90) scale(1.15)"),
    ]),
  ],
});

export const ExternalLinkIcon = /* @__PURE__ */ defineDrawing({
  name: "external-link",
  back: [
    rect(2, 5.4, 16.6, 16.6, 4.6),
  ],
  front: [
    line("M11.6 12.4L16 8", 3.6),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.6 2.4) rotate(-45) scale(1.25)"),
  ],
});

export const HistoryIcon = /* @__PURE__ */ defineDrawing({
  name: "history",
  back: [
    circle(12.2, 12, 7),
  ],
  front: [
    ...moving("arrow", [
      line("M6.2 7.4a7.8 7.8 0 1 1-1.4 7.2", 3),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(3.4 11.6) rotate(112) scale(0.9)"),
    ]),
    ...moving("hands", [
      line("M12.4 8v4.4l3 2", 2.8),
    ]),
  ],
});

export const LoaderIcon = /* @__PURE__ */ defineDrawing({
  name: "loader",
  back: [
    line("M12 3.4000000000000004a8.6 8.6 0 1 1-.01 0Z", 4),
  ],
  front: [
    line("M12 3.4a8.6 8.6 0 0 1 8.6 8.6", 4),
  ],
});

export const LogoutIcon = /* @__PURE__ */ defineDrawing({
  name: "logout",
  back: [
    rect(2, 2.4, 11.4, 19.2, 4),
  ],
  front: [
    line("M10 12h6", 3.6),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(22.4 12) rotate(0) scale(1)"),
  ],
});

export const PauseIcon = /* @__PURE__ */ defineDrawing({
  name: "pause",
  front: [
    ...moving("left", [
      rect(4.6, 3.4, 5.4, 17.2, 2.2),
    ]),
    ...moving("right", [
      rect(14, 3.4, 5.4, 17.2, 2.2),
    ]),
  ],
});

export const PlayIcon = /* @__PURE__ */ defineDrawing({
  name: "play",
  front: [
    path("M5.6 12.02C5.6 9.94 4.79 5.08 6.94 4.02C8.46 3.28 9.86 4.48 11.11 5.22C12.28 5.93 13.46 6.64 14.64 7.34C16.21 8.29 20.44 9.91 20.44 12C20.44 14.09 16.21 15.71 14.64 16.66C13.46 17.36 12.28 18.07 11.11 18.78C9.86 19.52 8.46 20.72 6.94 19.98C4.79 18.92 5.6 14.09 5.6 12.02Z"),
  ],
});

export const RefreshIcon = /* @__PURE__ */ defineDrawing({
  name: "refresh",
  front: [
    line("M18.8 9.2A7.4 7.4 0 0 0 6.6 7.6", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(3.8 12.2) rotate(108) scale(0.9)"),
    line("M5.2 14.8a7.4 7.4 0 0 0 12.2 1.6", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(20.2 11.8) rotate(-72) scale(0.9)"),
  ],
});

export const RepeatIcon = /* @__PURE__ */ defineDrawing({
  name: "repeat",
  front: [
    line("M4.4 11.4v-.6a4 4 0 0 1 4-4h6.4", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 6.8) rotate(0) scale(0.9)"),
    line("M19.6 12.6v.6a4 4 0 0 1-4 4H9.2", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 17.2) rotate(180) scale(0.9)"),
  ],
});

export const RepeatOffIcon = /* @__PURE__ */ defineDrawing({
  name: "repeat-off",
  front: [
    line("M4.4 11.4v-.6a4 4 0 0 1 4-4h6.4", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 6.8) rotate(0) scale(0.9)"),
    line("M19.6 12.6v.6a4 4 0 0 1-4 4H9.2", 3.2),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 17.2) rotate(180) scale(0.9)"),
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

export const RestoreIcon = /* @__PURE__ */ defineDrawing({
  name: "restore",
  back: [
    circle(12.2, 12, 6),
  ],
  front: [
    line("M6.2 7.4a7.8 7.8 0 1 1-1.4 7.2", 3.4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(3.4 11.6) rotate(112) scale(1)"),
    circle(12.2, 12, 2.8),
  ],
});

export const SelectorIcon = /* @__PURE__ */ defineDrawing({
  name: "selector",
  front: [
    ...moving("up", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 2.4) rotate(-90) scale(1.05)"),
    ]),
    ...moving("down", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 21.6) rotate(90) scale(1.05)"),
    ]),
  ],
});

export const UploadIcon = /* @__PURE__ */ defineDrawing({
  name: "upload",
  back: [
    line("M3.8 15.8v1.4a3.4 3.4 0 0 0 3.4 3.4h9.6a3.4 3.4 0 0 0 3.4-3.4v-1.4", 3.8),
  ],
  front: [
    line("M12 15v-5", 4),
    path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 2.2) rotate(-90) scale(1.15)"),
  ],
});

// --- issue-2 icons ---
/// The fat arrow of `arrow-left`, turned to point up or down.
const FAT_ARROW =
  "M22.2 11.98C22.2 13.3 22.02 14.73 20.72 15.41C19.58 16 18.13 15.8 16.88 15.8C16.04 15.8 14.96 15.64 14.16 15.92C11.75 16.78 13.9 19.99 11.68 20.79C9.96 21.4 7.76 18.54 6.62 17.5C5.12 16.13 1.99 14.22 1.99 12C1.99 9.78 5.12 7.87 6.62 6.5C7.76 5.46 9.96 2.6 11.68 3.21C13.9 4.01 11.75 7.22 14.16 8.08C14.95 8.36 16.01 8.2 16.84 8.2C18.09 8.2 19.54 8 20.69 8.58C22 9.23 22.2 10.66 22.2 11.98Z";

export const ArrowUpIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-up",
  front: [path(FAT_ARROW, "rotate(90 12 12)")],
});

export const ArrowDownIcon = /* @__PURE__ */ defineDrawing({
  name: "arrow-down",
  front: [path(FAT_ARROW, "rotate(-90 12 12)")],
});

export const ArrowsExchangeIcon = /* @__PURE__ */ defineDrawing({
  name: "arrows-exchange",
  front: [
    ...moving("arrow-right", [
      line("M2.8 7.2H14.6", 3.8),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(21.2 7.2) rotate(0) scale(0.95)"),
    ]),
    ...moving("arrow-left", [
      line("M21.2 16.8H9.4", 3.8),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(2.8 16.8) rotate(180) scale(0.95)"),
    ]),
  ],
});

export const TrendingUpIcon = /* @__PURE__ */ defineDrawing({
  name: "trending-up",
  front: [
    line("M2.8 17.4l6.2-6.2 4 4 7.6-7.6", 3.6),
    line("M14.8 7.4h5.8v5.8", 3.6),
  ],
});

export const TrendingDownIcon = /* @__PURE__ */ defineDrawing({
  name: "trending-down",
  front: [
    line("M2.8 6.6l6.2 6.2 4-4 7.6 7.6", 3.6),
    line("M14.8 16.6h5.8v-5.8", 3.6),
  ],
});
