/// What a text editor is made of.

import { createDuotoneIcon } from "../icon.tsx";
import { circle, line, moving, path, rect } from "../parts.tsx";

export const BoldIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "bold",
  front: [
    line("M7 5h6a3.5 3.5 0 0 1 0 7H7ZM7 12h7a3.5 3.5 0 0 1 0 7H7Z", 3.8),
  ],
});

export const CodeIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "code",
  back: [
    line("M13.8 4.4l-3.6 15.2", 3),
  ],
  front: [
    line("M7.4 7L2.8 12l4.6 5M16.6 7l4.6 5-4.6 5", 3.6),
  ],
});

export const ColumnInsertLeftIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "column-insert-left",
  back: [
    rect(13.2, 2.6, 8.4, 18.8, 3),
  ],
  front: [
    line("M6 8v8M2 12h8", 3.4),
  ],
});

export const ColumnInsertRightIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "column-insert-right",
  back: [
    rect(2.4, 2.6, 8.4, 18.8, 3),
  ],
  front: [
    line("M18 8v8M14 12h8", 3.4),
  ],
});

export const ColumnRemoveIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "column-remove",
  back: [
    rect(2.4, 2.6, 8.4, 18.8, 3),
  ],
  front: [
    line("M14.8 9.2l5.6 5.6M20.4 9.2l-5.6 5.6", 3.4),
  ],
});

export const FunctionIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "function",
  back: [
    line("M15 14l5.6 6.2M20.6 14L15 20.2", 3),
  ],
  front: [
    line("M3.4 19.8c2.8.4 4.2-1 4.8-3.8L10 8c.6-2.8 2-4.2 4.8-3.8M6.2 11h7.2", 3),
  ],
});

export const GridIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "grid",
  back: [
    ...moving("tile-2", [
      rect(12.8, 2.2, 9, 9, 3),
    ]),
    ...moving("tile-4", [
      rect(2.2, 12.8, 9, 9, 3),
    ]),
  ],
  front: [
    ...moving("tile-1", [
      rect(2.2, 2.2, 9, 9, 3),
    ]),
    ...moving("tile-3", [
      rect(12.8, 12.8, 9, 9, 3),
    ]),
  ],
});

export const GridPlusIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "grid-plus",
  back: [
    ...moving("tile-2", [
      rect(12.8, 2.2, 9, 9, 3),
    ]),
    ...moving("tile-4", [
      rect(2.2, 12.8, 9, 9, 3),
    ]),
  ],
  front: [
    ...moving("tile-1", [
      rect(2.2, 2.2, 9, 9, 3),
    ]),
    ...moving("plus", [
      line("M17.3 13.6v7.4M13.6 17.3H21", 3.2),
    ]),
  ],
});

export const Heading1Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-1",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M15.8 12.6l2.8-1.8V18", 2.7),
    ]),
  ],
});

export const Heading2Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-2",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M15.4 12.6c.4-1.4 1.4-2 2.7-2 1.6 0 2.5.9 2.5 2.2 0 .8-.4 1.5-1.2 2.3L15.6 18h5.2", 2.7),
    ]),
  ],
});

export const Heading3Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-3",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M15.6 10.8h4.8l-2.8 3c2 0 3.2.9 3.2 2.2 0 1.3-1.2 2.2-2.8 2.2-1.2 0-2.2-.5-2.7-1.4", 2.7),
    ]),
  ],
});

export const Heading4Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-4",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M19.2 18.2v-7.4L15 16h6.2", 2.7),
    ]),
  ],
});

export const Heading5Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-5",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M20.2 10.8H16l-.4 3.4c.6-.5 1.4-.7 2.4-.7 1.6 0 2.8.9 2.8 2.4s-1.2 2.4-2.8 2.4c-1.2 0-2.2-.5-2.7-1.4", 2.7),
    ]),
  ],
});

export const Heading6Icon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading-6",
  front: [
    ...moving("letter", [
      line("M3.2 6v12M10.4 6v12M3.2 12h7.2", 3),
    ]),
    ...moving("digit", [
      line("M20 11.4c-.5-.5-1.1-.7-1.8-.7-1.8 0-2.8 1.6-2.8 4.2 0 2.4 1.1 3.4 2.8 3.4 1.5 0 2.7-.9 2.7-2.4s-1.1-2.3-2.6-2.3c-1.2 0-2.3.6-2.8 1.6", 2.7),
    ]),
  ],
});

export const HeadingIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "heading",
  front: [
    line("M6.4 4.8v14.4M17.6 4.8v14.4M6.4 12h11.2", 3.8),
  ],
});

export const ItalicIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "italic",
  front: [
    line("M10.4 4.8h7.4M6.2 19.2h7.4M14.2 4.8L9.8 19.2", 3.4),
  ],
});

export const KanbanIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "kanban",
  back: [
    ...moving("column-2", [
      rect(9.1, 2.6, 5.8, 11.4, 2.4),
    ]),
  ],
  front: [
    ...moving("column-1", [
      rect(2, 2.6, 5.8, 18.8, 2.4),
    ]),
    ...moving("column-3", [
      rect(16.2, 2.6, 5.8, 15.4, 2.4),
    ]),
  ],
});

export const LetterCaseIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "letter-case",
  back: [
    line("M18 11.8a3.2 3.2 0 1 0 .01 0M21.2 11.6v7", 3),
  ],
  front: [
    line("M2.8 18.6L8 5.4l5.2 13.2M4.8 14.2h6.4", 3.2),
  ],
});

export const ListChecksIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "list-checks",
  back: [
    line("M13 6h7.6M13 12h7.6M13 18h7.6", 3.4),
  ],
  front: [
    line("M2.8 5.8l2 2L8.4 4M2.8 12l2 2 3.6-3.8M2.8 18.2l2 2 3.6-3.8", 2.6),
  ],
});

export const ListDetailsIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "list-details",
  back: [
    line("M14.2 5h6.4M14.2 9h3.6M14.2 15.4h6.4M14.2 19.4h3.6", 2.8),
  ],
  front: [
    ...moving("box-1", [
      rect(2.4, 2.8, 8, 8, 2.6),
    ]),
    ...moving("box-2", [
      rect(2.4, 13.2, 8, 8, 2.6),
    ]),
  ],
});

export const ListIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "list",
  back: [
    line("M11 6h9.4M11 12h9.4M11 18h9.4", 3.4),
  ],
  front: [
    ...moving("bullet-1", [
      circle(4.4, 6, 2.4),
    ]),
    ...moving("bullet-2", [
      circle(4.4, 12, 2.4),
    ]),
    ...moving("bullet-3", [
      circle(4.4, 18, 2.4),
    ]),
  ],
});

export const ListNumbersIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "list-numbers",
  back: [
    line("M12.6 6h8M12.6 12h8M12.6 18h8", 3.4),
  ],
  front: [
    line("M3.6 4.8L5.4 3.6v5.6M3.4 14.4c.2-1 .9-1.5 1.8-1.5 1.8 0 2.1 1.8.7 3.2L3.4 19h4.2", 2.5),
  ],
});

export const MathFractionIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "math-fraction",
  back: [
    ...moving("top", [
      rect(7.4, 1.6, 9.2, 7.4, 2.6),
    ]),
    ...moving("bottom", [
      rect(7.4, 15, 9.2, 7.4, 2.6),
    ]),
  ],
  front: [
    line("M3.6 12h16.8", 3.4),
  ],
});

export const MathSymbolsIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "math-symbols",
  back: [
    line("M14.4 6.8h6.4M14.4 15h6.4M14.4 19.4h6.4", 3),
  ],
  front: [
    line("M6.6 3.4v6.8M3.2 6.8H10M4.2 14.6l4.8 4.8M9 14.6l-4.8 4.8", 3),
  ],
});

export const MaximizeIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "maximize",
  back: [
    rect(7.6, 7.6, 8.8, 8.8, 2.6),
  ],
  front: [
    line("M3.6 8.4V6.2a2.6 2.6 0 0 1 2.6-2.6h2.2M15.6 3.6h2.2a2.6 2.6 0 0 1 2.6 2.6v2.2M20.4 15.6v2.2a2.6 2.6 0 0 1-2.6 2.6h-2.2M8.4 20.4H6.2a2.6 2.6 0 0 1-2.6-2.6v-2.2", 3.4),
  ],
});

export const NumberIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "number",
  front: [
    line("M10 3.8L7.4 20.2M16.6 3.8L14 20.2M4.8 8.8h15M3.8 15.2h15", 3),
  ],
});

export const PencilRulerIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "pencil-ruler",
  back: [
    ...moving("ruler", [
      rect(8.6, -0.6, 6.8, 25.2, 2.2, "rotate(-45 12 12)"),
    ]),
  ],
  front: [
    ...moving("pencil", [
      path("M8.6 2.6Q8.6-.2 12-.2T15.4 2.6V17.4L13.2 22.2Q12 24.2 10.8 22.2L8.6 17.4Z", "rotate(45 12 12)"),
    ]),
  ],
  mark: [
    ...moving("pencil", [
      line("M9.8 5.4h4.4M9.8 16.4h4.4", 1.5, "rotate(45 12 12)"),
    ]),
  ],
});

export const RectangleIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "rectangle",
  front: [
    rect(2, 5.4, 20, 13.2, 4),
  ],
});

export const RectangleTallIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "rectangle-tall",
  front: [
    rect(5.4, 2, 13.2, 20, 4),
  ],
});

export const RegexIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "regex",
  back: [
    rect(2.8, 13.4, 8, 8, 2.6),
  ],
  front: [
    line("M16.4 3.6v10M12.2 6.2l8.4 4.8M20.6 6.2L12.2 11", 3),
  ],
});

export const ReplaceIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "replace",
  back: [
    rect(2, 2, 8.4, 8.4, 2.8),
  ],
  front: [
    ...moving("target", [
      rect(12, 12, 10, 10, 3),
    ]),
    ...moving("arrow", [
      line("M12.8 5h1.4a4 4 0 0 1 4 4", 2.8),
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(18.2 11) rotate(90) scale(0.6)"),
    ]),
  ],
});

export const RowInsertBottomIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "row-insert-bottom",
  back: [
    rect(2.6, 2.4, 18.8, 8.4, 3),
  ],
  front: [
    line("M12 14v8M8 18h8", 3.4),
  ],
});

export const RowInsertTopIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "row-insert-top",
  back: [
    rect(2.6, 13.2, 18.8, 8.4, 3),
  ],
  front: [
    line("M12 2v8M8 6h8", 3.4),
  ],
});

export const RowRemoveIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "row-remove",
  back: [
    rect(2.6, 2.4, 18.8, 8.4, 3),
  ],
  front: [
    line("M9.2 14.8l5.6 5.6M14.8 14.8l-5.6 5.6", 3.4),
  ],
});

export const RowsIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "rows",
  back: [
    rect(2.4, 12.8, 19.2, 8.4, 3),
  ],
  front: [
    rect(2.4, 2.8, 19.2, 8.4, 3),
  ],
});

export const SelectAllIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "select-all",
  back: [
    line("M3.2 7V5.8a2.6 2.6 0 0 1 2.6-2.6H7M17 3.2h1.2a2.6 2.6 0 0 1 2.6 2.6V7M20.8 17v1.2a2.6 2.6 0 0 1-2.6 2.6H17M7 20.8H5.8a2.6 2.6 0 0 1-2.6-2.6V17M11 3.2h2M11 20.8h2M3.2 11v2M20.8 11v2", 2.8),
  ],
  front: [
    rect(7.4, 7.4, 9.2, 9.2, 2.6),
  ],
});

export const SeparatorIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "separator",
  front: [
    ...moving("line", [
      line("M3.6 12h16.8", 3.4),
    ]),
    ...moving("up", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 2.2) rotate(-90) scale(0.8)"),
    ]),
    ...moving("down", [
      path("M-6-4.4Q-6-6.8-4.2-5.2L-.4-1.6Q1.1 0-.4 1.6L-4.2 5.2Q-6 6.8-6 4.4Z", "translate(12 21.8) rotate(90) scale(0.8)"),
    ]),
  ],
});

export const SidebarLeftCollapseIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-left-collapse",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(2, 2.8, 7.8, 18.4, 3.6),
    ]),
    ...moving("arrow", [
      line("M17.6 8.8L14.4 12l3.2 3.2", 3),
    ]),
  ],
});

export const SidebarLeftExpandIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-left-expand",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(2, 2.8, 7.8, 18.4, 3.6),
    ]),
    ...moving("arrow", [
      line("M14.6 8.8l3.2 3.2-3.2 3.2", 3),
    ]),
  ],
});

export const SidebarLeftIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-left",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(2, 2.8, 7.8, 18.4, 3.6),
    ]),
  ],
});

export const SidebarRightCollapseIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-right-collapse",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(14.2, 2.8, 7.8, 18.4, 3.6),
    ]),
    ...moving("arrow", [
      line("M6.4 8.8L9.6 12l-3.2 3.2", 3),
    ]),
  ],
});

export const SidebarRightExpandIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-right-expand",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(14.2, 2.8, 7.8, 18.4, 3.6),
    ]),
    ...moving("arrow", [
      line("M9.4 8.8L6.2 12l3.2 3.2", 3),
    ]),
  ],
});

export const SidebarRightIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sidebar-right",
  back: [
    rect(2, 2.8, 20, 18.4, 4.6),
  ],
  front: [
    ...moving("column", [
      rect(14.2, 2.8, 7.8, 18.4, 3.6),
    ]),
  ],
});

export const SpellcheckIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "spellcheck",
  back: [
    line("M3.4 14L8.4 4l5 10M5.4 10.6h6", 3.2),
  ],
  front: [
    line("M11.2 16.8l3.2 3.2 6.4-6.8", 3.4),
  ],
});

export const StrikethroughIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "strikethrough",
  back: [
    line("M16.4 7.2c-.8-2-2.4-2.8-4.4-2.8-2.8 0-4.4 1.5-4.4 3.6 0 1.8 1.2 3 4.4 4 3.4 1 4.8 2.2 4.8 4.2 0 2.2-1.8 3.4-4.6 3.4-2.3 0-4-.9-4.7-2.8", 3.4),
  ],
  front: [
    line("M3.4 12h17.2", 3.2),
  ],
});

export const SumIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "sum",
  front: [
    line("M17.8 7.8V4.8H6.4L12.8 12l-6.4 7.2h11.4v-3", 3.4),
  ],
});

export const TableIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "table",
  back: [
    rect(2, 10, 9, 5, 1.6),
    rect(13, 10, 9, 5, 1.6),
    rect(2, 16.6, 9, 5, 1.6),
    rect(13, 16.6, 9, 5, 1.6),
  ],
  front: [
    rect(2, 2.4, 20, 6.4, 2.8),
  ],
});

export const TableOffIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "table-off",
  back: [
    rect(2, 10, 9, 5, 1.6),
    rect(13, 10, 9, 5, 1.6),
    rect(2, 16.6, 9, 5, 1.6),
    rect(13, 16.6, 9, 5, 1.6),
  ],
  front: [
    rect(2, 2.4, 20, 6.4, 2.8),
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M6.2 2.2l17.4 17.4M.4 4.8l17.4 17.4", 1.5),
    ]),
  ],
});

export const TableRowIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "table-row",
  back: [
    rect(2, 2, 20, 4.8, 2),
    rect(2, 17.2, 20, 4.8, 2),
  ],
  front: [
    rect(2, 8.9, 20, 6.2, 2.6),
  ],
});

export const TextSizeIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "text-size",
  back: [
    line("M13.8 13.4V12h7.6v1.4M17.6 12v7M16.2 19H19", 2.8),
  ],
  front: [
    line("M2.8 7.2V5h11.4v2.2M8.5 5v14M6.4 19h4.2", 3.2),
  ],
});

export const TransformIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "transform",
  back: [
    line("M5.4 5.4h13.2v13.2H5.4Z", 2.6),
  ],
  front: [
    circle(5.4, 5.4, 3.4),
    circle(18.6, 5.4, 3.4),
    circle(5.4, 18.6, 3.4),
    circle(18.6, 18.6, 3.4),
  ],
});

export const ZoomInIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "zoom-in",
  back: [
    rect(9.41, 14.5, 15.18, 5, 2.5, "rotate(45 17 17)"),
  ],
  front: [
    circle(10, 10, 8.6),
  ],
  mark: [
    line("M6.2 10h7.6M10 6.2v7.6", 2.6),
  ],
});

export const ZoomOutIcon = /* @__PURE__ */ createDuotoneIcon({
  name: "zoom-out",
  back: [
    rect(9.41, 14.5, 15.18, 5, 2.5, "rotate(45 17 17)"),
  ],
  front: [
    circle(10, 10, 8.6),
  ],
  mark: [
    line("M6.2 10h7.6", 2.6),
  ],
});
