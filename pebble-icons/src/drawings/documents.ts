/// Files, folders, notes and the other things that hold writing.

import { defineDrawing } from "../drawing.ts";
import { branded, circle, line, moving, path, rect, sheer } from "../geometry.ts";

export const ArchiveIcon = /* @__PURE__ */ defineDrawing({
  name: "archive",
  back: [
    rect(1.8, 2.8, 20.4, 7.2, 2.6),
  ],
  front: [
    rect(3.4, 9.4, 17.2, 12.4, 3.8),
  ],
  mark: [
    line("M9.4 13.8h5.2", 2.7),
  ],
});

export const BookmarkPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "bookmark-plus",
  front: [
    path("M11.98 2.2C14.04 2.2 17.08 1.65 18.63 3.34C19.8 4.6 19.6 6.46 19.6 8.04C19.6 9.76 19.6 11.48 19.6 13.2C19.6 14.6 19.6 16 19.6 17.4C19.6 18.58 19.84 20.05 18.92 20.96C16.79 23.07 14.39 19.24 12.26 19.01C10.01 18.77 8.66 21.64 6.48 21.56C5.63 21.52 4.91 20.99 4.58 20.22C4.24 19.4 4.4 18.32 4.4 17.44C4.4 15.89 4.4 14.35 4.4 12.8C4.4 11.17 4.4 9.55 4.4 7.92C4.4 6.43 4.24 4.74 5.23 3.5C6.73 1.63 9.88 2.2 11.98 2.2Z"),
  ],
  mark: [
    line("M12 6.4v7.2M8.4 10h7.2", 2.5),
  ],
});

export const BoxIcon = /* @__PURE__ */ defineDrawing({
  name: "box",
  front: [
    path("M10.4 2Q12 1.2 13.6 2L20.4 5.6Q21.8 6.4 21.8 8.2V15.8Q21.8 17.6 20.4 18.4L13.6 22Q12 22.8 10.4 22L3.6 18.4Q2.2 17.6 2.2 15.8V8.2Q2.2 6.4 3.6 5.6Z"),
  ],
  mark: [
    line("M6.2 8.4L12 11.6l5.8-3.2M12 11.6v6.6", 2.1),
  ],
});

export const ClipboardIcon = /* @__PURE__ */ defineDrawing({
  name: "clipboard",
  back: [
    rect(6, 1.4, 12, 11, 3.8),
  ],
  front: [
    rect(3, 5.8, 18, 16.6, 5.2),
  ],
  mark: [
    rect(7.6, 9.6, 8.8, 2.8, 1.4),
  ],
});

export const ClipboardListIcon = /* @__PURE__ */ defineDrawing({
  name: "clipboard-list",
  back: [
    rect(6, 1.4, 12, 11, 3.8),
  ],
  front: [
    rect(3, 5.8, 18, 16.6, 5.2),
  ],
  mark: [
    ...moving("dot-1", [
      circle(7.8, 12, 1.5),
    ]),
    ...moving("dot-2", [
      circle(7.8, 17.2, 1.5),
    ]),
    ...moving("lines", [
      line("M12 12h4.6M12 17.2h4.6", 2.4),
    ]),
  ],
});

export const CopyIcon = /* @__PURE__ */ defineDrawing({
  name: "copy",
  back: [
    rect(8, 1.6, 14.4, 14.4, 4.4),
  ],
  front: [
    rect(1.6, 8, 14.4, 14.4, 4.4),
  ],
});

export const CopyPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "copy-plus",
  back: [
    rect(8, 1.6, 14.4, 14.4, 4.4),
  ],
  front: [
    rect(1.6, 8, 14.4, 14.4, 4.4),
  ],
  mark: [
    line("M8.8 11.4v7.6M5 15.2h7.6", 2.6),
  ],
});

export const FeatherIcon = /* @__PURE__ */ defineDrawing({
  name: "feather",
  back: [
    ...moving("quill", [
      path("M8.09 2.31C7.19 3.65 5.32 6.84 6.34 8.44C6.75 9.08 8.71 9.62 8.66 10.44C8.62 11.08 7.92 10.94 7.5 11.1C6.82 11.36 6.48 12.12 6.66 12.81C7.06 14.35 10.39 18.81 12.04 16.55C12.66 15.71 12.61 13.96 12.76 12.94C13 11.32 13.42 9.63 13.5 8C13.57 6.69 13.37 5.32 13.31 4.02C13.25 2.83 13.58 0.28 12.83 -0.65C11.4 -2.44 8.83 1.21 8.09 2.31Z", "rotate(45 12 12)"),
    ]),
  ],
  front: [
    ...moving("quill", [
      path("M11.37 7.74C11.45 5.72 11.66 3.7 12.02 1.7C12.18 0.84 12.25 -0.6 13.02 -1.13C13.86 -1.7 14.65 -1.17 15.25 -0.57C17.27 1.47 18.44 4.17 18.31 7.06C18.25 8.45 17.21 9.03 16.22 9.86C15.97 10.08 15.42 10.38 15.32 10.72C15.03 11.63 17.14 10.99 16.94 12.3C16.72 13.74 13.88 18.15 12.18 16.67C11.49 16.07 11.59 14.58 11.52 13.72C11.36 11.73 11.3 9.74 11.37 7.74Z", "rotate(45 12 12)"),
      line("M12 16V25.2", 2.5, "rotate(45 12 12)"),
    ]),
  ],
});

export const FileCodeIcon = /* @__PURE__ */ defineDrawing({
  name: "file-code",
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
    line("M8.8 12.4l-2.9 3 2.9 3M12.4 12.4l2.9 3-2.9 3", 2.2),
  ],
});

export const FileDocxIcon = /* @__PURE__ */ defineDrawing({
  name: "file-docx",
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
    line("M6.2 12l1.8 7 2.6-5 2.6 5 1.8-7", 2),
  ],
});

export const FileDownloadIcon = /* @__PURE__ */ defineDrawing({
  name: "file-download",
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
    line("M10.6 11v7.6M7.3 15.6l3.3 3.2 3.3-3.2", 2.4),
  ],
});

export const FileExportIcon = /* @__PURE__ */ defineDrawing({
  name: "file-export",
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
    line("M6.4 15.4h8M11.2 12.1l3.3 3.3-3.3 3.3", 2.4),
  ],
});

export const FileOffIcon = /* @__PURE__ */ defineDrawing({
  name: "file-off",
  front: [
    ...moving("front", [
      path("M2.8 9.6Q2.8 5 7.4 5H12.4Q14 5 15.1 6.1L17.3 8.3Q18.4 9.4 18.4 11V17.8Q18.4 22.4 13.8 22.4H7.4Q2.8 22.4 2.8 17.8Z"),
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

export const FilePdfIcon = /* @__PURE__ */ defineDrawing({
  name: "file-pdf",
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
    line("M8.2 19.4v-7.8h3a2.4 2.4 0 0 1 0 4.8h-3", 2.3),
  ],
});

export const FilePlusIcon = /* @__PURE__ */ defineDrawing({
  name: "file-plus",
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
    line("M10.6 11.6v7.6M6.8 15.4h7.6", 2.5),
  ],
});

export const FileSearchIcon = /* @__PURE__ */ defineDrawing({
  name: "file-search",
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
    line("M9.8 11.2a3.2 3.2 0 1 0 .01 0M12.2 16.8l2.6 2.6", 2.1),
  ],
});

export const FileSpreadsheetIcon = /* @__PURE__ */ defineDrawing({
  name: "file-spreadsheet",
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
    ...moving("cell-1", [
      rect(6, 11.2, 3.8, 3.2, 0.8),
    ]),
    ...moving("cell-2", [
      rect(6, 16.4, 3.8, 3.2, 0.8),
    ]),
    ...moving("cell-3", [
      rect(11.4, 11.2, 3.8, 3.2, 0.8),
    ]),
    ...moving("cell-4", [
      rect(11.4, 16.4, 3.8, 3.2, 0.8),
    ]),
  ],
});

export const FileTextIcon = /* @__PURE__ */ defineDrawing({
  name: "file-text",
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
    line("M7 9.8h3.4M7 14h7.4M7 18.2h5", 2.2),
  ],
});

export const FileTimeIcon = /* @__PURE__ */ defineDrawing({
  name: "file-time",
  back: [
    ...moving("under", [
      rect(7, 1.2, 14, 17, 4.2),
    ]),
  ],
  front: [
    ...moving("sheet", [
      rect(2.4, 3.2, 15.6, 19.4, 4.4),
    ]),
  ],
  mark: [
    ...moving("sheet", [
      line("M6.4 8.4h7.6M6.4 12.6h4.2", 2.3),
    ]),
  ],
  badge: { sign: "M17.6 15v2.8l2 1.3" },
});

export const FileUploadIcon = /* @__PURE__ */ defineDrawing({
  name: "file-upload",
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
    line("M10.6 19v-7.6M7.3 14.4l3.3-3.2 3.3 3.2", 2.4),
  ],
});

export const FileZipIcon = /* @__PURE__ */ defineDrawing({
  name: "file-zip",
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
    ...moving("tooth-1", [
      rect(8, 6.8, 2.6, 2.2, 0.6),
    ]),
    ...moving("tooth-2", [
      rect(10.6, 9.2, 2.6, 2.2, 0.6),
    ]),
    ...moving("tooth-3", [
      rect(8, 11.6, 2.6, 2.2, 0.6),
    ]),
    ...moving("tooth-4", [
      rect(8.2, 15.2, 4.8, 4.6, 1.2),
    ]),
  ],
});

export const FolderOpenIcon = /* @__PURE__ */ defineDrawing({
  name: "folder-open",
  back: [
    ...moving("pocket", [
      path("M10.08 18.4C8.01 18.4 5.11 18.9 3.57 17.16C2.16 15.57 2.6 12.95 2.6 11C2.6 7.76 1.88 3.09 6.32 2.81C7.55 2.74 9.28 2.54 10.39 3.14C11.42 3.69 11.9 4.74 13.15 5.02C15.47 5.54 18.62 4.22 20.46 6.26C21.77 7.73 21.4 10.08 21.4 11.89C21.4 13.71 21.7 15.98 20.24 17.36C18.93 18.6 16.98 18.4 15.32 18.4C13.57 18.4 11.83 18.4 10.08 18.4Z"),
    ]),
  ],
  front: [
    path("M16.72 22C13.8 22 10.88 22 7.96 22C6.48 22 3.89 22.47 2.71 21.44C1.25 20.16 2.35 17.83 2.76 16.26C3.19 14.59 3.37 11.68 4.8 10.56C5.77 9.81 7.09 10 8.24 10C9.71 10 11.17 10 12.64 10C14.44 10 16.24 10 18.04 10C18.84 10 19.9 9.82 20.68 10.01C21.7 10.26 22.49 11.08 22.62 12.14C22.78 13.42 22 15.15 21.68 16.4C21.3 17.86 21.14 20.11 20.03 21.21C19.14 22.1 17.87 22 16.72 22Z"),
  ],
});

export const FolderPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "folder-plus",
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
  mark: [
    line("M12 11.6v7.4M8.3 15.3h7.4", 2.6),
  ],
});

export const FolderSearchIcon = /* @__PURE__ */ defineDrawing({
  name: "folder-search",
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
  mark: [
    line("M11.2 11.8a3 3 0 1 0 .01 0M13.5 17l2.5 2.5", 2.3),
  ],
});

export const FolderShareIcon = /* @__PURE__ */ defineDrawing({
  name: "folder-share",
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
  mark: [
    line("M8.4 15.3h7M12.4 12.2l3.2 3.1-3.2 3.1", 2.5),
  ],
});

export const InboxIcon = /* @__PURE__ */ defineDrawing({
  name: "inbox",
  back: [
    rect(5.6, 2.4, 12.8, 10, 2.8),
  ],
  front: [
    path("M12 21.8C10.56 21.8 9.12 21.8 7.68 21.8C6.17 21.8 4.49 21.91 3.27 20.85C1.72 19.52 2 17.23 2 15.4C2 14.43 1.81 13.17 2.19 12.28C2.55 11.44 3.37 10.86 4.28 10.8C5.25 10.75 6.37 10.72 7.18 11.31C7.83 11.8 8.01 12.6 8.5 13.22C9.46 14.44 10.95 14.9 12.46 14.78C13.73 14.69 14.87 14.11 15.61 13.06C15.99 12.54 16.15 11.89 16.65 11.45C17.58 10.63 19.82 10.5 20.88 11.18C22.35 12.12 22 14.16 22 15.68C22 17.43 22.21 19.55 20.76 20.83C19.54 21.91 17.84 21.8 16.32 21.8C14.88 21.8 13.44 21.8 12 21.8Z"),
  ],
});

/// A bold pair of curly braces, a JSON file. In the brand tone it is amber, a shade deeper on a
/// light surface so it holds there.
const JSON_COLOUR = ["#CA8A04", "#FBBF24"] as const;

export const JsonIcon = /* @__PURE__ */ defineDrawing({
  name: "json",
  front: branded(JSON_COLOUR, [
    ...moving("brace-l", [line("M9.9 3.2Q7.6 3.2 7.6 6.4V9.6Q7.6 11.8 3.2 12Q7.6 12.2 7.6 14.4V17.6Q7.6 20.8 9.9 20.8", 3.2)]),
    ...moving("brace-r", [line("M14.1 3.2Q16.4 3.2 16.4 6.4V9.6Q16.4 11.8 20.8 12Q16.4 12.2 16.4 14.4V17.6Q16.4 20.8 14.1 20.8", 3.2)]),
  ]),
});

/// A bold "Y", a YAML file. Violet in the brand tone.
const YAML_COLOUR = ["#7C3AED", "#A78BFA"] as const;

export const YamlIcon = /* @__PURE__ */ defineDrawing({
  name: "yaml",
  front: branded(YAML_COLOUR, [line("M5.2 4.2L12 13L18.8 4.2M12 13V20.2", 3.6)]),
});

/// A dot with two arcs growing out of it, an XML file. Orange in the brand tone.
const XML_COLOUR = ["#EA580C", "#FB923C"] as const;

export const XmlIcon = /* @__PURE__ */ defineDrawing({
  name: "xml",
  front: branded(XML_COLOUR, [
    ...moving("dot", [circle(5.4, 18.6, 2.5)]),
    ...moving("arc-1", [line("M5.4 10A8.6 8.6 0 0 1 14 18.6", 3)]),
    ...moving("arc-2", [line("M5.4 3.4A15.2 15.2 0 0 1 20.6 18.6", 3)]),
  ]),
});

/// A rounded square of rows of a dot and a bar, a CSV file. Teal in the brand tone.
const CSV_COLOUR = ["#0D9488", "#2DD4BF"] as const;

export const CsvIcon = /* @__PURE__ */ defineDrawing({
  name: "csv",
  front: branded(CSV_COLOUR, [rect(2.4, 2.4, 19.2, 19.2, 5.6)]),
  mark: [
    line("M7 8.2h.01M10.4 8.2h6.8M7 12h.01M10.4 12h6.8M7 15.8h.01M10.4 15.8h6.8", 2.3),
  ],
});

/// A sticking plaster, a patch or a diff. Red in the brand tone.
const PATCH_COLOUR = ["#DC2626", "#F87171"] as const;
const PATCH_TURN = "rotate(-45 12 12)";

export const PatchIcon = /* @__PURE__ */ defineDrawing({
  name: "patch",
  front: branded(PATCH_COLOUR, [rect(0.8, 7.6, 22.4, 8.8, 4.4, PATCH_TURN)]),
  mark: [
    line("M7.7 7.6V16.4M16.3 7.6V16.4", 1.3, PATCH_TURN),
    circle(10.8, 10.8, 0.9, PATCH_TURN),
    circle(13.2, 10.8, 0.9, PATCH_TURN),
    circle(10.8, 13.2, 0.9, PATCH_TURN),
    circle(13.2, 13.2, 0.9, PATCH_TURN),
  ],
});

/// A copyright sign in a disc, a LICENSE file.
export const LicenseIcon = /* @__PURE__ */ defineDrawing({
  name: "license",
  front: [circle(12, 12, 10.2)],
  mark: [line("M15.77 9.36A4.6 4.6 0 1 0 15.77 14.64", 2.3)],
});

/// A sound wave of five bars, an audio file.
export const AudioIcon = /* @__PURE__ */ defineDrawing({
  name: "audio",
  front: [
    ...moving("bar-1", [line("M3.6 9.6v4.8", 2.8)]),
    ...moving("bar-2", [line("M7.8 5.6v12.8", 2.8)]),
    ...moving("bar-3", [line("M12 2.8v18.4", 2.8)]),
    ...moving("bar-4", [line("M16.2 7v10", 2.8)]),
    ...moving("bar-5", [line("M20.4 9.6v4.8", 2.8)]),
  ],
});

/// Three lines of plain text, a text file.
export const TextIcon = /* @__PURE__ */ defineDrawing({
  name: "text",
  front: [
    ...moving("line-1", [line("M3.6 5.8h16.8", 2.8)]),
    ...moving("line-2", [line("M3.6 12h11.4", 2.8)]),
    ...moving("line-3", [line("M3.6 18.2h14.2", 2.8)]),
  ],
});

export const MailAlertIcon = /* @__PURE__ */ defineDrawing({
  name: "mail-alert",
  front: [
    rect(1.6, 4.2, 20.8, 15.6, 4.4),
  ],
  mark: [
    line("M5.8 9l6.2 4.6L18.2 9", 2.4),
  ],
  badge: { sign: "M17.6 14.2v3M17.6 21h.01" },
});

export const MailIcon = /* @__PURE__ */ defineDrawing({
  name: "mail",
  front: [
    rect(1.6, 4.2, 20.8, 15.6, 4.4),
  ],
  mark: [
    line("M5.8 9l6.2 4.6L18.2 9", 2.4),
  ],
});

export const MarkdownIcon = /* @__PURE__ */ defineDrawing({
  name: "markdown",
  front: [
    rect(1.2, 4.6, 21.6, 14.8, 4),
  ],
  mark: [
    line("M4.8 15.6V8.8l3 3.4 3-3.4v6.8M16.8 8.6v6.8M14 13l2.8 3 2.8-3", 2),
  ],
});

export const NotebookIcon = /* @__PURE__ */ defineDrawing({
  name: "notebook",
  front: [
    rect(5, 2, 16, 20, 4.4),
    ...moving("rings", [
      rect(2, 5.6, 5.4, 2.4, 1.2),
      rect(2, 11, 5.4, 2.4, 1.2),
      rect(2, 16.4, 5.4, 2.4, 1.2),
    ]),
  ],
  mark: [
    line("M10.8 8h6M10.8 12h6", 2.2),
  ],
});

export const PapersIcon = /* @__PURE__ */ defineDrawing({
  name: "papers",
  back: [
    ...moving("sheet-left", [
      sheer(0.55, rect(2.8, 3.2, 13, 15.4, 3.4, "rotate(-15 9.5 11)")),
    ]),
    ...moving("sheet-right", [
      sheer(0.85, rect(8.4, 2.2, 13, 15.4, 3.4, "rotate(13 15 10)")),
    ]),
  ],
  front: [
    rect(4, 7.4, 16, 15.2, 4),
  ],
  mark: [
    line("M8.4 13.2h7.2M8.4 17.4h4.4", 2.2),
  ],
});

export const PencilPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "pencil-plus",
  front: [
    path("M12 1.2C16.82 1.22 15.8 6.6 15.8 9.96C15.8 11.41 15.8 12.87 15.8 14.32C15.8 14.95 15.95 15.79 15.8 16.4C15.53 17.51 14.58 18.74 14.05 19.76C13.6 20.62 13.16 21.88 12 21.88C10.84 21.88 10.4 20.62 9.95 19.76C9.42 18.74 8.47 17.51 8.2 16.4C8.05 15.79 8.2 14.95 8.2 14.32C8.2 12.87 8.2 11.41 8.2 9.96C8.2 6.6 7.18 1.22 12 1.2Z", "translate(-1.4 -1.4) rotate(45 12 12)"),
  ],
  mark: [
    line("M9.4 7.4h5.2", 1.6, "translate(-1.4 -1.4) rotate(45 12 12)"),
  ],
  badge: { sign: "M17.6 14.4v6.4M14.4 17.6h6.4" },
});

export const SheetStackIcon = /* @__PURE__ */ defineDrawing({
  name: "sheet-stack",
  back: [
    ...moving("sheet-1", [
      sheer(0.55, rect(6.2, 1.4, 11.6, 13, 3.6)),
    ]),
    ...moving("sheet-2", [
      sheer(0.85, rect(4, 5.4, 16, 13, 4)),
    ]),
  ],
  front: [
    rect(2, 10.4, 20, 12.2, 4),
  ],
  mark: [
    line("M7.2 15.2h9.6M7.2 18.8h5.8", 2.2),
  ],
});

export const SquareCheckIcon = /* @__PURE__ */ defineDrawing({
  name: "square-check",
  front: [
    rect(2.4, 2.4, 19.2, 19.2, 5.6),
  ],
  mark: [
    line("M7.2 12.4l3.2 3.2 6.2-6.6", 3),
  ],
});

export const StickyNoteIcon = /* @__PURE__ */ defineDrawing({
  name: "sticky-note",
  back: [
    path("M15.65 15.65C16.66 14.65 19.08 14.48 20.41 14.83C21.04 15 21.29 15.82 20.87 16.32C19.98 17.38 18.88 18.32 17.91 19.29C17.4 19.8 16.55 21.02 15.82 21.08C13.98 21.24 14.8 16.51 15.65 15.65Z"),
  ],
  front: [
    path("M3.59 3.61C4.72 2.48 6.4 2.6 7.88 2.6C9.27 2.6 10.65 2.6 12.04 2.6C13.43 2.6 14.81 2.6 16.2 2.6C17.48 2.6 18.87 2.5 19.98 3.26C21.4 4.22 21.4 5.98 21.4 7.52C21.4 8.91 21.54 10.35 20.53 11.47C18.81 13.39 16.03 11.94 14.06 13.39C12.06 14.86 13.1 17.19 12.4 19.15C11.5 21.67 7.71 21.75 5.38 21.29C2.58 20.73 2.6 18.08 2.6 15.76C2.6 14.32 2.6 12.88 2.6 11.44C2.6 9.18 1.86 5.38 3.59 3.61Z"),
  ],
});

export const WritingIcon = /* @__PURE__ */ defineDrawing({
  name: "writing",
  back: [
    rect(1.8, 2, 14, 18.6, 4.2),
  ],
  front: [
    path("M8.4 4.6Q8.4 1.4 12 1.4T15.6 4.6V15.4L13.2 19.8Q12 21.6 10.8 19.8L8.4 15.4Z", "translate(4.4 2.8) rotate(45 12 12)"),
  ],
  mark: [
    line("M9.4 7h5.2", 1.6, "translate(4.4 2.8) rotate(45 12 12)"),
  ],
});

// --- issue-2 icons ---
export const FolderOffIcon = /* @__PURE__ */ defineDrawing({
  name: "folder-off",
  back: [
    ...moving("pocket", [
      path("M10.08 18.4C8.01 18.4 5.11 18.9 3.57 17.16C2.16 15.57 2.6 12.95 2.6 11C2.6 7.76 1.88 3.09 6.32 2.81C7.55 2.74 9.28 2.54 10.39 3.14C11.42 3.69 11.9 4.74 13.15 5.02C15.47 5.54 18.62 4.22 20.46 6.26C21.77 7.73 21.4 10.08 21.4 11.89C21.4 13.71 21.7 15.98 20.24 17.36C18.93 18.6 16.98 18.4 15.32 18.4C13.57 18.4 11.83 18.4 10.08 18.4Z"),
    ]),
  ],
  front: [
    ...moving("flap", [
      rect(1.8, 8.6, 20.4, 13.4, 4.6),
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
