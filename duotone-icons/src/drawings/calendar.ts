/// Calendars and clocks.

import { defineDrawing } from "../drawing.ts";
import { circle, line, moving, path, rect } from "../geometry.ts";

export const AlarmClockIcon = /* @__PURE__ */ defineDrawing({
  name: "alarm-clock",
  back: [
    ...moving("bells", [
      circle(5.2, 5.6, 3.9),
      circle(18.8, 5.6, 3.9),
    ]),
    ...moving("feet", [
      line("M6.8 19.4L4.8 22.2M17.2 19.4L19.2 22.2", 2.8),
    ]),
  ],
  front: [
    ...moving("face", [
      circle(12, 12.8, 9),
    ]),
  ],
  mark: [
    ...moving("hands", [
      line("M12 8.2V13L15.4 15", 2.6),
    ]),
  ],
});

export const CalendarBlankIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-blank",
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
    rect(6.4, 12.2, 11.2, 2.9, 1.45),
  ],
});

export const CalendarCheckIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-check",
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
    line("M8.2 15.2l2.7 2.7 5-5.2", 2.8),
  ],
});

export const CalendarDotIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-dot",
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
    circle(12, 15.2, 3.2),
  ],
});

export const CalendarDueIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-due",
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
    line("M12 11.6v4", 2.9),
    circle(12, 19.4, 1.6),
  ],
});

export const CalendarMonthIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-month",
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
    ...moving("month-1", [
      rect(6.2, 11.2, 5, 3.6, 1.2),
    ]),
    ...moving("month-2", [
      rect(6.2, 16.6, 5, 3.6, 1.2),
    ]),
    ...moving("month-3", [
      rect(12.8, 11.2, 5, 3.6, 1.2),
    ]),
    ...moving("month-4", [
      rect(12.8, 16.6, 5, 3.6, 1.2),
    ]),
  ],
});

export const CalendarOffIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-off",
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

export const CalendarPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-plus",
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
    line("M12 11.4v7.6M8.2 15.2h7.6", 2.8),
  ],
});

export const CalendarStatsIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-stats",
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
    ...moving("bar-1", [
      rect(6, 15.6, 3, 4.4, 1.2),
    ]),
    ...moving("bar-2", [
      rect(10.5, 11.2, 3, 8.8, 1.2),
    ]),
    ...moving("bar-3", [
      rect(15, 13.4, 3, 6.6, 1.2),
    ]),
  ],
});

export const CalendarUserIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-user",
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
    circle(12, 12.8, 2.5),
    path("M12 16.2C12.92 16.2 13.86 16.33 14.69 16.75C15.54 17.18 17.74 19.36 16.39 20.26C15.75 20.69 14.21 20.4 13.44 20.4C11.65 20.4 9.82 20.51 8.03 20.4C6.18 20.28 7.98 17.7 8.63 17.18C9.58 16.43 10.82 16.2 12 16.2Z"),
  ],
});

export const CalendarWeekIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-week",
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
    ...moving("week-1", [
      rect(5.8, 11.2, 3, 8.8, 1.5),
    ]),
    ...moving("week-2", [
      rect(10.5, 11.2, 3, 8.8, 1.5),
    ]),
    ...moving("week-3", [
      rect(15.2, 11.2, 3, 8.8, 1.5),
    ]),
  ],
});

export const CalendarXIcon = /* @__PURE__ */ defineDrawing({
  name: "calendar-x",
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
    line("M9 12.2l6 6M15 12.2l-6 6", 2.7),
  ],
});

export const ClockEditIcon = /* @__PURE__ */ defineDrawing({
  name: "clock-edit",
  front: [
    circle(12, 12, 10.2),
  ],
  mark: [
    line("M12 6.6v5.8l3.8 2.4", 2.6),
  ],
  badge: { sign: "M14.4 20.8l.7-2.8 4-4 2.1 2.1-4 4Z", width: 1.1 },
});

export const ClockIcon = /* @__PURE__ */ defineDrawing({
  name: "clock",
  front: [
    circle(12, 12, 10.2),
  ],
  mark: [
    line("M12 6.6v5.8l3.8 2.4", 2.6),
  ],
});

export const ClockPlusIcon = /* @__PURE__ */ defineDrawing({
  name: "clock-plus",
  front: [
    circle(12, 12, 10.2),
  ],
  mark: [
    line("M12 6.6v5.8l3.8 2.4", 2.6),
  ],
  badge: { sign: "M17.6 14.4v6.4M14.4 17.6h6.4" },
});

export const HourglassIcon = /* @__PURE__ */ defineDrawing({
  name: "hourglass",
  back: [
    ...moving("glass", [
      rect(3.4, 1.2, 17.2, 4.2, 2.1),
      rect(3.4, 18.6, 17.2, 4.2, 2.1),
    ]),
  ],
  front: [
    ...moving("glass", [
      path("M12 20C9.63 20 5.16 20.46 5.93 16.71C6.27 15.01 7.93 13.66 7.93 12C7.93 9.68 4.66 7.84 6.25 5.26C6.71 4.53 7.5 4.05 8.37 4C9.87 3.92 11.41 4 12.92 4C14.31 4 16.18 3.7 17.27 4.7C19.9 7.09 16.33 9.37 16.09 11.62C15.9 13.45 17.62 14.77 18.03 16.53C18.94 20.4 14.46 20 12 20Z"),
    ]),
  ],
  mark: [
    ...moving("glass", [
      path("M12 7.6C12.55 7.6 14.12 7.33 14.45 7.85C14.89 8.55 12.63 10.4 12 10.4C11.37 10.4 9.11 8.55 9.55 7.85C9.88 7.33 11.45 7.6 12 7.6Z"),
      path("M12 14.2C12.92 14.2 16.69 16.08 15.16 17.26C14.69 17.62 13.51 17.4 12.94 17.4C11.7 17.4 10.44 17.49 9.21 17.4C7.69 17.29 9.33 15.34 9.81 14.95C10.43 14.45 11.2 14.2 12 14.2Z"),
    ]),
  ],
});

export const StopwatchIcon = /* @__PURE__ */ defineDrawing({
  name: "stopwatch",
  back: [
    rect(9.4, 1.2, 5.2, 3.6, 1.8),
    line("M18.4 6.8l1.8-1.8", 2.4),
  ],
  front: [
    circle(12, 13.4, 8.8),
  ],
  mark: [
    ...moving("hand", [
      line("M12 13.4L15.4 9.2", 2.6),
    ]),
  ],
});
