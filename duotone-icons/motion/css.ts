/// Writes `motion.css` from the tables in `sets/`, so every rule has the same shape.

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as library from "../src/index.ts";
import { FRAMES, type Move, type Table } from "./kit.ts";
import { draw, jelly, performer } from "./shared.ts";
import { arrows } from "./sets/arrows.ts";
import { brands } from "./sets/brands.ts";
import { calendar } from "./sets/calendar.ts";
import { core } from "./sets/core.ts";
import { devices } from "./sets/devices.ts";
import { documents } from "./sets/documents.ts";
import { editor } from "./sets/editor.ts";
import { interfaceIcons } from "./sets/interface.ts";
import { symbols } from "./sets/symbols.ts";
import { world } from "./sets/world.ts";

/// The motion of every drawing, by its name.
export const MOTIONS: Table = {
  ...core,
  ...arrows,
  ...brands,
  ...calendar,
  ...devices,
  ...documents,
  ...editor,
  ...interfaceIcons,
  ...symbols,
  ...world,
};

/// Every part the drawings really have, as `icon__part`. The tables were written for glass, which
/// has parts this set has no use for, such as the shine, so what a drawing lacks is left out.
function drawn(): Set<string> {
  const found = new Set<string>();
  for (const [name, Icon] of Object.entries(library)) {
    if (!name.endsWith("Icon") || typeof Icon !== "function") continue;
    const html = renderToStaticMarkup(createElement(Icon as () => null));
    for (const [, part] of html.matchAll(/class="duotone-([\w-]+__[\w-]+)"/g)) found.add(part);
  }
  return found;
}

/// What every drawing that has such a part does with it: its badge pops, its strike is drawn.
function shared(): string[] {
  const badge = performer("badge", 0.55, [
    ["0%", {}],
    ["25%", { s: 0.5 }],
    ["58%", { r: 14, s: 1.3 }],
    ["80%", { r: -5, s: 0.94 }],
    ["100%", {}],
  ])("badge", { at: [17.6, 17.6], delay: 0.12 });
  return [badge, draw("strike", { delay: 0.08 })].map((moved) =>
    rule(['[data-duotone-icon] [data-move="' + moved.parts[0] + '"]'], moved.lines),
  );
}

const rule = (selectors: string[], lines: string[]) =>
  `    ${selectors.join(",\n    ")} {\n${lines.map((line) => `      ${line};\n`).join("")}    }`;

/// The motion of every drawing, by its name, for the parts it really has. What both the
/// stylesheet and the phone are written from.
export function motions(): [string, Move[]][] {
  const has = drawn();
  return Object.entries(MOTIONS).map(([icon, all]) => {
    // A drawing that is left with nothing to do gives the whole front a jelly wobble.
    const there = all.map((move) => ({
      ...move,
      parts: move.parts.filter((part) => has.has(`${icon}__${part}`)),
    }));
    const moves = there.filter((move) => move.parts.length > 0);
    const acts = moves.some((move) =>
      move.lines.some((line) => /^--duotone-(play|shape): /.test(line)),
    );
    if (!acts && has.has(`${icon}__front`)) moves.push(jelly("front"));
    return [icon, moves];
  });
}

/// The rules of the drawings. Parts that are told the same are told it in one rule. A part is
/// named by one class, so a page full of icons costs no more to style than without motion.
function rules(all: [string, Move[]][]): string[] {
  const told = new Map<string, { selectors: string[]; lines: string[] }>();
  for (const [icon, moves] of all) {
    for (const { parts, lines, child } of moves) {
      const key = lines.join("\n");
      const same = told.get(key) ?? { selectors: [], lines };
      for (const part of parts) {
        const inside = child ? ` > ${child}` : "";
        same.selectors.push(`.duotone-${icon}__${part}${inside}`);
      }
      told.set(key, same);
    }
  }
  return [...told.values()].map(({ selectors, lines }) => rule(selectors, lines));
}

/// What a pointer can press, choose or pick up: the icons in it move with it.
const PRESSABLE = [
  "button",
  "a[href]",
  "summary",
  '[role="button"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="option"]',
  '[role="tab"]',
  '[role="treeitem"]',
];
/// What else counts as one thing under the pointer.
const GROUPS = [...PRESSABLE, '[data-slot="badge"]', "[data-duotone-group]"];
const list = (selectors: string[]) => `:is(${selectors.join(", ")})`;

const HEAD = `/* Small cartoon motions, one per icon: parts squash, stretch, hop or swing while the pointer
   is on the icon or on the button around it. Turn them on with \`data-duotone-motion\` on any
   element around the icons, and mark a group that is no button with \`data-duotone-group\`.

   Written by \`bun run motion\` from the tables in \`motion/\`. Don't edit it by hand.

   A rule names the part that moves. \`--duotone-play\` is what it performs on the way in.
   \`--duotone-on\` is 1 while hovered: a part that stays in its new pose reads it, and eases back
   once the pointer leaves. */

/* How much every bounce is exaggerated: the wind up, the squash and stretch and the overshoot.
   0 moves stiffly, 1 is the full cartoon, more is wilder. Set it here for every icon, or on
   any element for the icons inside it. */
:where(:root) {
  --duotone-spring: 0.75;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  [data-duotone-motion] {
    [data-move] {
      --duotone-on: 0;
      transform-origin: 12px 12px;
      transition: transform 0.28s cubic-bezier(0.3, calc(1 + var(--duotone-spring) * 0.6), 0.5, 1);
    }

    /* A button of its own inside what is hovered waits for the pointer itself. */
    ${list([...GROUPS, "[data-duotone-icon]"])}:hover
      [data-move]:not(${list(GROUPS)}:hover ${list(PRESSABLE)}:not(:hover) *) {
      --duotone-on: 1;
      transition: none;
      animation: var(--duotone-play, none);

      /* A shape that changes its own size, not just how it is placed. */
      > rect {
        transition: none;
        animation: var(--duotone-shape, none);
      }
    }
`;

export function motionCss(): string {
  const all = [...shared(), ...rules(motions())];
  return `${HEAD}\n${all.join("\n\n")}\n  }\n}\n\n${[...FRAMES.values()].join("\n\n")}\n`;
}
