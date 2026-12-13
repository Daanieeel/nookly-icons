/// Written by `bun run motion` from `motion/`, for `drawings/calendar.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AlarmClockIcon: Dance = {
  bells: { at: [12, 12.8], acts: [{ frames: "buzz", time: 0.55 }] },
  face: { at: [12, 21.8], acts: [{ frames: "shake", time: 0.6 }] },
  hands: { at: [12, 21.8], acts: [{ frames: "shake", time: 0.6 }] },
};

export const CalendarBlankIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 13.6], acts: [{ frames: "boing", time: 0.5 }] },
};

export const CalendarCheckIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const CalendarDotIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 15.2], acts: [{ frames: "pop", time: 0.5, delay: 0.08 }] },
};

export const CalendarDueIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 20.6], acts: [{ frames: "due", time: 0.6, delay: 0.08 }] },
};

export const CalendarMonthIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "month-1": { at: [8.7, 13], acts: [{ frames: "pop", time: 0.5 }] },
  "month-2": { at: [8.7, 18.4], acts: [{ frames: "pop", time: 0.5, delay: 0.07 }] },
  "month-3": { at: [15.3, 13], acts: [{ frames: "pop", time: 0.5, delay: 0.14 }] },
  "month-4": { at: [15.3, 18.4], acts: [{ frames: "pop", time: 0.5, delay: 0.21000000000000002 }] },
};

export const CalendarOffIcon: Dance = {
  page: { at: [12, 15], acts: [{ frames: "shake", time: 0.6 }] },
  rings: { at: [12, 15], acts: [{ frames: "shake", time: 0.6 }] },
};

export const CalendarPlusIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 15.2], acts: [{ frames: "spin", time: 0.55 }] },
};

export const CalendarStatsIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "bar-1": { at: [7.5, 20], acts: [{ frames: "grow", time: 0.55 }] },
  "bar-2": { at: [12, 20], acts: [{ frames: "grow", time: 0.55, delay: 0.08 }] },
  "bar-3": { at: [16.5, 20], acts: [{ frames: "grow", time: 0.55, delay: 0.16 }] },
};

export const CalendarUserIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 20.4], acts: [{ frames: "hop", time: 0.6, delay: 0.08 }] },
};

export const CalendarWeekIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  "week-1": { at: [7.3, 20], acts: [{ frames: "grow", time: 0.55 }] },
  "week-2": { at: [12, 20], acts: [{ frames: "grow", time: 0.55, delay: 0.08 }] },
  "week-3": { at: [16.7, 20], acts: [{ frames: "grow", time: 0.55, delay: 0.16 }] },
};

export const CalendarXIcon: Dance = {
  rings: { at: [12, 7.2], acts: [{ frames: "rings", time: 0.55, delay: 0.05 }] },
  page: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 15.2], acts: [{ frames: "spin", time: 0.55 }] },
};

export const ClockEditIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 12.4], acts: [{ frames: "whirl", time: 0.75 }] },
};

export const ClockIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 12.4], acts: [{ frames: "whirl", time: 0.75 }] },
};

export const ClockPlusIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 12.4], acts: [{ frames: "whirl", time: 0.75 }] },
};

export const HourglassIcon: Dance = {
  glass: { at: [12, 12], acts: [{ frames: "tip-over", time: 0.7 }], hold: { r: 180 } },
};

export const StopwatchIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  hand: { at: [12, 13.4], acts: [{ frames: "whirl", time: 0.75 }] },
};
