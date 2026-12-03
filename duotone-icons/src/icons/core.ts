/// The drawings the sidebar and the titlebar started with.

import { createDuotoneIcon } from "../icon.tsx";
import { circle, line, moving, path, rect, sheer } from "../parts.tsx";

export const ArrowLeftIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "arrow-left",
  front: [
    path("M22.2 11.98C22.2 13.3 22.02 14.73 20.72 15.41C19.58 16 18.13 15.8 16.88 15.8C16.04 15.8 14.96 15.64 14.16 15.92C11.75 16.78 13.9 19.99 11.68 20.79C9.96 21.4 7.76 18.54 6.62 17.5C5.12 16.13 1.99 14.22 1.99 12C1.99 9.78 5.12 7.87 6.62 6.5C7.76 5.46 9.96 2.6 11.68 3.21C13.9 4.01 11.75 7.22 14.16 8.08C14.95 8.36 16.01 8.2 16.84 8.2C18.09 8.2 19.54 8 20.69 8.58C22 9.23 22.2 10.66 22.2 11.98Z"),
  ],
});

export const ArrowRightIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "arrow-right",
  front: [
    path("M22.2 11.98C22.2 13.3 22.02 14.73 20.72 15.41C19.58 16 18.13 15.8 16.88 15.8C16.04 15.8 14.96 15.64 14.16 15.92C11.75 16.78 13.9 19.99 11.68 20.79C9.96 21.4 7.76 18.54 6.62 17.5C5.12 16.13 1.99 14.22 1.99 12C1.99 9.78 5.12 7.87 6.62 6.5C7.76 5.46 9.96 2.6 11.68 3.21C13.9 4.01 11.75 7.22 14.16 8.08C14.95 8.36 16.01 8.2 16.84 8.2C18.09 8.2 19.54 8 20.69 8.58C22 9.23 22.2 10.66 22.2 11.98Z", "matrix(-1 0 0 1 24 0)"),
  ],
});

export const BookIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "book",
  back: [
    ...moving("pages", [
      rect(7, 1.6, 14.4, 17.4, 4.4),
    ]),
  ],
  front: [
    ...moving("cover", [
      rect(2.6, 5, 15, 17.4, 4.8),
    ]),
  ],
  mark: [
    ...moving("cover", [
      rect(6, 8.8, 8.2, 2.7, 1.35),
      rect(6, 16.2, 8.2, 2.7, 1.35),
    ]),
  ],
});

export const BookmarkIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "bookmark",
  back: [
    ...moving("behind", [
      path("M15.48 1.4C17.31 1.4 19.81 1 21.15 2.57C22.15 3.73 22 5.37 22 6.8C22 8.31 22 9.81 22 11.32C22 12.94 22.63 16.69 21.4 17.84C19.66 19.48 17.58 16.66 15.82 16.46C13.85 16.24 12.63 18.47 10.76 18.34C10.06 18.3 9.43 17.85 9.16 17.2C8.87 16.51 9 15.58 9 14.84C9 13.52 9 12.2 9 10.88C9 9.47 9 8.05 9 6.64C9 5.3 8.89 3.8 9.76 2.67C11.06 0.99 13.62 1.4 15.48 1.4Z"),
    ]),
  ],
  front: [
    ...moving("ribbon", [
      path("M10 5C11.98 5 14.76 4.54 16.17 6.3C17.72 8.23 17 12 17 14.32C17 15.56 17 16.8 17 18.04C17 18.79 17.12 19.67 16.83 20.38C16.51 21.14 15.81 21.66 14.97 21.7C12.99 21.77 11.8 19.38 9.73 19.57C7.75 19.75 5.62 23.07 3.65 21.1C2.39 19.84 3 16.37 3 14.68C3 13.27 3 11.85 3 10.44C3 8.94 2.89 7.22 4.04 6.06C5.51 4.57 8.1 5 10 5Z"),
    ]),
  ],
  mark: [
    ...moving("ribbon", [
      line("M7.2 10.4h5.6", 2.5),
    ]),
  ],
});

export const CalendarClockIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "calendar-clock",
  back: [
    rect(3.6, 2.8, 16.8, 13, 4.5),
    ...moving("rings", [
      rect(6.4, 0.8, 3.4, 6.4, 1.7),
      rect(14.2, 0.8, 3.4, 6.4, 1.7),
    ]),
  ],
  front: [
    ...moving("page", [
      rect(2, 7.6, 20, 14.8, 5),
    ]),
  ],
  mark: [
    ...moving("face", [
      circle(12, 15.2, 5),
    ]),
  ],
  over: "M12 12.8v2.6l1.8 1.3",
  overMove: "hands",
});

export const CalendarGridIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "calendar-grid",
  back: [
    rect(3.6, 2.8, 16.8, 13, 4.5),
    ...moving("rings", [
      rect(6.4, 0.8, 3.4, 6.4, 1.7),
      rect(14.2, 0.8, 3.4, 6.4, 1.7),
    ]),
  ],
  front: [
    ...moving("page", [
      rect(2, 7.6, 20, 14.8, 5),
    ]),
  ],
  mark: [
    ...moving("day-1", [
      circle(7.4, 13.2, 1.45),
    ]),
    ...moving("day-4", [
      circle(7.4, 17.9, 1.45),
    ]),
    ...moving("day-2", [
      circle(12, 13.2, 1.45),
    ]),
    ...moving("day-5", [
      circle(12, 17.9, 1.45),
    ]),
    ...moving("day-3", [
      circle(16.6, 13.2, 1.45),
    ]),
    ...moving("day-6", [
      circle(16.6, 17.9, 1.45),
    ]),
  ],
});

export const CalendarIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "calendar",
  back: [
    rect(3.6, 2.8, 16.8, 13, 4.5),
    ...moving("rings", [
      rect(6.4, 0.8, 3.4, 6.4, 1.7),
      rect(14.2, 0.8, 3.4, 6.4, 1.7),
    ]),
  ],
  front: [
    ...moving("page", [
      rect(2, 7.6, 20, 14.8, 5),
    ]),
  ],
  mark: [
    ...moving("page", [
      rect(6.4, 12.2, 11.2, 2.9, 1.45),
    ]),
    ...moving("today", [
      circle(8.2, 18.2, 1.65),
    ]),
  ],
});

export const CardsIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cards",
  back: [
    ...moving("card-back", [
      rect(8.8, 1.8, 12.8, 16.4, 4.2, "rotate(12 15 10)"),
    ]),
  ],
  front: [
    ...moving("card-front", [
      rect(2.4, 4.8, 14.4, 17.8, 4.6, "rotate(-8 9.6 13.7)"),
    ]),
  ],
  mark: [
    ...moving("card-front", [
      rect(6.9, 11, 5.4, 5.4, 1.4, "rotate(37 9.6 13.7)"),
    ]),
  ],
});

export const ChartIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "chart",
  back: [
    rect(2, 11, 20, 11.4, 4.6),
  ],
  front: [
    ...moving("bar-1", [
      rect(3.2, 9.4, 4.8, 10.4, 2.4),
    ]),
    ...moving("bar-2", [
      rect(9.6, 1.8, 4.8, 18, 2.4),
    ]),
    ...moving("bar-3", [
      rect(16, 5.6, 4.8, 14.2, 2.4),
    ]),
  ],
});

export const CheckSquareIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "check-square",
  back: [
    ...moving("shadow", [
      rect(6.2, 1.8, 16, 16, 5.6),
    ]),
  ],
  front: [
    ...moving("box", [
      rect(2, 5.4, 16.8, 16.8, 6),
    ]),
  ],
  mark: [
    ...moving("tick", [
      line("M6.4 14l2.9 2.9 5.2-5.6", 3),
    ]),
  ],
});

export const ClipboardCheckIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "clipboard-check",
  back: [
    ...moving("clip", [
      rect(6, 1.4, 12, 11, 3.8),
    ]),
  ],
  front: [
    ...moving("board", [
      rect(3, 5.8, 18, 16.6, 5.2),
    ]),
  ],
  mark: [
    ...moving("tick", [
      line("M8.4 14.2l2.6 2.6 4.8-5.1", 2.9),
    ]),
  ],
});

export const CloudCheckIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud-check",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
  mark: [
    line("M8 14.8l2.9 2.9 5.2-5.4", 2.8),
  ],
});

export const CloudIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
});

export const CloudOffIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud-off",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
    ...moving("strike", [
      line("M3.4 3.6l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M6.1 2.3l17.2 17.2M.9 5.1l17.2 17.2", 1.5),
    ]),
  ],
});

export const CloudStormIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud-storm",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
  mark: [
    path("M13.1 16.6C13.64 15.98 16.06 13.86 14.97 13.13C14.31 12.68 13.25 13.41 12.85 12.44C12.65 11.94 13.52 10.08 12.55 10.11C11.99 10.12 11.23 11.43 10.89 11.85C10.19 12.69 9.26 13.55 8.72 14.5C7.96 15.83 10.43 15.4 10.81 16.04C11.28 16.84 10.33 17.74 10.49 18.55C10.7 19.69 12.8 16.95 13.1 16.6Z"),
  ],
});

export const CloudUpIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud-up",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
  mark: [
    line("M12 18.4v-7.2M8.6 14.4L12 11l3.4 3.4", 2.5),
  ],
});

export const CloudXIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "cloud-x",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
  mark: [
    line("M9.2 11.8l5.6 5.6M14.8 11.8l-5.6 5.6", 2.6),
  ],
});

export const ColumnsIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "columns",
  front: [
    rect(1.6, 3.2, 20.8, 17.6, 4.6),
  ],
  hole: [
    ...moving("divider", [
      rect(11, 1, 2, 22, 0),
    ]),
  ],
});

export const DashboardIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "dashboard",
  back: [
    rect(6.4, 6.4, 11.2, 11.2, 4),
  ],
  front: [
    ...moving("tile-a", [
      rect(2, 2, 9.3, 12, 3.8),
    ]),
    ...moving("tile-b", [
      rect(2, 15.4, 9.3, 6.6, 3),
    ]),
    ...moving("tile-c", [
      rect(12.7, 2, 9.3, 6.8, 3.2),
    ]),
    ...moving("tile-d", [
      rect(12.7, 10.2, 9.3, 11.8, 3.8),
    ]),
  ],
});

export const FileIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "file",
  back: [
    ...moving("sheet", [
      rect(7.4, 1.6, 14, 17, 4.4),
    ]),
  ],
  front: [
    ...moving("front", [
      path("M2.8 9.6Q2.8 5 7.4 5H12.4Q14 5 15.1 6.1L17.3 8.3Q18.4 9.4 18.4 11V17.8Q18.4 22.4 13.8 22.4H7.4Q2.8 22.4 2.8 17.8Z"),
    ]),
  ],
  mark: [
    ...moving("fold", [
      path("M12.65 10.75C11.86 9.94 12.11 6.32 13.61 7.61C14.22 8.14 16.02 9.55 16.02 10.38C16.03 11.63 13.29 11.37 12.65 10.75Z"),
    ]),
  ],
});

export const FileImportIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "file-import",
  back: [
    rect(7, 1.6, 14.4, 17, 4.4),
  ],
  front: [
    rect(2.6, 5, 15.4, 17.4, 4.8),
  ],
  mark: [
    line("M10.3 9.8v7.6M6.9 14.4l3.4 3.4 3.4-3.4", 2.5),
  ],
});

export const FolderIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "folder",
  back: [
    ...moving("pocket", [
      path("M10.08 18.4C8.01 18.4 5.11 18.9 3.57 17.16C2.16 15.57 2.6 12.95 2.6 11C2.6 7.76 1.88 3.09 6.32 2.81C7.55 2.74 9.28 2.54 10.39 3.14C11.42 3.69 11.9 4.74 13.15 5.02C15.47 5.54 18.62 4.22 20.46 6.26C21.77 7.73 21.4 10.08 21.4 11.89C21.4 13.71 21.7 15.98 20.24 17.36C18.93 18.6 16.98 18.4 15.32 18.4C13.57 18.4 11.83 18.4 10.08 18.4Z"),
    ]),
  ],
  front: [
    ...moving("flap", [
      rect(1.8, 8.6, 20.4, 13.4, 4.6),
    ]),
  ],
});

export const GearIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "gear",
  back: [
    circle(12, 12, 6.2),
  ],
  front: [
    circle(12, 12, 8),
    rect(10, 0.9, 4, 6, 2, "rotate(0 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(45 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(90 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(135 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(180 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(225 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(270 12 12)"),
    rect(10, 0.9, 4, 6, 2, "rotate(315 12 12)"),
  ],
  hole: [
    circle(12, 12, 2.9),
  ],
});

export const GraduationCapIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "graduation-cap",
  back: [
    ...moving("cap", [
      path("M12 20.8C9.86 20.8 6.59 19.92 5.64 17.76C5.17 16.7 5.4 15.3 5.4 14.17C5.4 12.95 5.18 11.51 6.19 10.61C7.26 9.65 9.35 10 10.72 10C12.59 10 14.5 9.9 16.36 10C17.21 10.05 17.98 10.57 18.36 11.33C18.79 12.2 18.6 13.45 18.6 14.41C18.6 15.66 18.85 17.16 18.09 18.24C16.84 20.03 14.07 20.8 12 20.8Z"),
    ]),
    ...moving("tassel", [
      line("M20.8 9v6.8", 2),
      circle(20.8, 17.6, 1.9),
    ]),
  ],
  front: [
    ...moving("cap", [
      path("M12.02 13.7C9.95 13.7 7.7 12.11 5.87 11.24C4.78 10.73 1.56 9.8 1.56 8.4C1.56 6.99 4.81 6.06 5.9 5.54C7.71 4.68 9.93 3.11 11.98 3.1C14.04 3.09 16.28 4.68 18.1 5.54C19.19 6.06 22.44 6.99 22.44 8.4C22.44 9.81 19.19 10.74 18.1 11.26C16.28 12.12 14.07 13.68 12.02 13.7Z"),
    ]),
  ],
  mark: [
    ...moving("cap", [
      circle(12, 8.4, 1.7),
    ]),
  ],
});

export const NoteIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "note",
  back: [
    rect(7, 1.6, 14.4, 17, 4.4),
  ],
  front: [
    ...moving("page", [
      rect(2.6, 5, 15.4, 17.4, 4.8),
    ]),
  ],
  mark: [
    ...moving("line-1", [
      line("M6.8 10.4h7", 2.2),
    ]),
    ...moving("line-2", [
      line("M6.8 14.4h7", 2.2),
    ]),
    ...moving("line-3", [
      line("M6.8 18.4h3.8", 2.2),
    ]),
  ],
});

export const PencilIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "pencil",
  back: [
    rect(2.2, 6.4, 14.4, 15.4, 4.6),
  ],
  front: [
    path("M12 1C13.61 1 15.28 1.53 16 3.1C16.92 5.12 16.4 8.1 16.4 10.28C16.4 12.34 16.81 14.92 16.29 16.91C15.96 18.13 14.97 19.28 14.31 20.34C13.74 21.25 13.25 22.42 12 22.42C10.75 22.42 10.26 21.25 9.69 20.34C9.03 19.28 8.04 18.13 7.71 16.91C7.19 14.92 7.6 12.34 7.6 10.28C7.6 8.1 7.08 5.12 8 3.1C8.72 1.53 10.39 1 12 1Z", "translate(1.2 -.6) rotate(45 12 12)"),
  ],
  mark: [
    line("M8.8 7.6h6.4", 1.6, "translate(1.2 -.6) rotate(45 12 12)"),
  ],
});

export const PinIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "pin",
  back: [
    ...moving("spot", [
      circle(15.2, 14.6, 5.4),
    ]),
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
});

export const PotIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "pot",
  back: [
    ...moving("pan", [
      circle(4.2, 14, 3),
      circle(19.8, 14, 3),
    ]),
    ...moving("steam-1", [
      line("M9 2.4C7.9 3.7 10.1 4.9 9 6.4", 2.3),
    ]),
    ...moving("steam-2", [
      line("M15 2.4C13.9 3.7 16.1 4.9 15 6.4", 2.3),
    ]),
  ],
  front: [
    ...moving("pan", [
      path("M12 22.4C9.76 22.4 7.15 22.61 5.45 20.85C3.8 19.14 4 16.63 4 14.44C4 12.45 3.59 9.74 6.19 9.21C8.1 8.81 10.52 9.2 12.48 9.2C14.32 9.2 17.73 8.58 19.15 9.89C20.37 11.02 20 13.04 20 14.56C20 16.77 20.17 19.31 18.43 20.97C16.71 22.61 14.19 22.4 12 22.4Z"),
    ]),
  ],
  mark: [
    ...moving("pan", [
      line("M7.8 13.6h8.4", 2.5),
    ]),
  ],
});

export const ScreenIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "screen",
  back: [
    ...moving("bubble", [
      circle(17.2, 6.6, 5),
    ]),
    ...moving("stand", [
      rect(6.6, 14, 8.8, 8.6, 3),
    ]),
  ],
  front: [
    ...moving("board", [
      rect(1.8, 4.8, 19, 13.8, 4.6),
    ]),
  ],
  mark: [
    ...moving("line-1", [
      line("M6.4 10h8", 2.5),
    ]),
    ...moving("line-2", [
      line("M6.4 14h4.4", 2.5),
    ]),
  ],
});

export const SearchIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "search",
  back: [
    rect(9.41, 14.5, 15.18, 5, 2.5, "rotate(45 17 17)"),
  ],
  front: [
    circle(10, 10, 8.6),
  ],
  hole: [
    circle(10, 10, 3.3),
  ],
});

export const StackIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "stack",
  back: [
    ...moving("low", [
      sheer(0.36, rect(0, 0, 17, 17, 4.4, "translate(12 16.4) scale(1 .56) rotate(45) translate(-8.5 -8.5)")),
    ]),
    ...moving("middle", [
      sheer(0.64, rect(0, 0, 17, 17, 4.4, "translate(12 11.8) scale(1 .56) rotate(45) translate(-8.5 -8.5)")),
    ]),
  ],
  front: [
    ...moving("top", [
      rect(0, 0, 17, 17, 4.4, "translate(12 7.2) scale(1 .56) rotate(45) translate(-8.5 -8.5)"),
    ]),
  ],
});

export const TrashIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "trash",
  back: [
    ...moving("lid", [
      rect(7.9, 1, 8.2, 5.4, 2.4),
      rect(2.4, 3.8, 19.2, 5, 2.5),
    ]),
  ],
  front: [
    ...moving("bin", [
      path("M12 22.6C10.04 22.6 7.52 22.99 6.06 21.36C4.6 19.72 4.84 16.84 4.66 14.79C4.52 13.25 3.99 11.15 4.41 9.67C4.76 8.41 5.91 7.49 7.21 7.41C9.19 7.28 11.22 7.4 13.2 7.4C14.94 7.4 17.45 7 18.77 8.28C20.32 9.8 19.5 12.95 19.33 14.95C19.14 17.06 19.41 20.1 17.66 21.64C16.16 22.96 13.84 22.6 12 22.6Z"),
    ]),
  ],
  mark: [
    ...moving("bin", [
      line("M9.6 12.2v5.8M14.4 12.2v5.8", 2.5),
    ]),
  ],
});

export const WarningIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "warning",
  front: [
    ...moving("sign", [
      path("M12 22.2C10.19 22.2 8.37 22.2 6.56 22.2C4.65 22.2 2.18 22.61 1.09 20.64C0.04 18.76 1.57 16.7 2.5 15.09C3.39 13.55 4.28 12 5.17 10.45C6.07 8.89 6.97 7.33 7.86 5.77C8.81 4.14 9.79 1.76 12 1.76C14.21 1.76 15.19 4.14 16.14 5.77C17.03 7.33 17.93 8.89 18.83 10.45C19.72 12 20.61 13.55 21.5 15.09C22.43 16.7 23.96 18.76 22.91 20.64C21.82 22.61 19.35 22.2 17.44 22.2C15.63 22.2 13.81 22.2 12 22.2Z"),
    ]),
  ],
  mark: [
    ...moving("bang", [
      line("M12 8.6v5.4", 2.8),
      circle(12, 18, 1.65),
    ]),
  ],
});
