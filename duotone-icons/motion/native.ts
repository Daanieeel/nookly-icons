/// Writes the motion tables as numbers for the phone, from the same `Move`s that `css.ts` writes
/// the stylesheet from. A move that is only a stylesheet (a line that draws itself, a rect that
/// changes its own shape) has no numbers and is left out: those parts stay still on the phone.

import { type Act, type Move, type Pose, NATIVE_FRAMES } from "./kit.ts";

const REST: Record<string, number> = {
  x: 0,
  y: 0,
  r: 0,
  kx: 0,
  ky: 0,
  sx: 1,
  sy: 1,
  dy: 0,
  across: 1,
  along: 1,
};

interface Step {
  at?: [number, number];
  acts: Act[];
  hold?: Record<string, number>;
}

/// What a drawing's moves come to, by part.
export function stepsOf(moves: Move[]): Record<string, Step> {
  const steps: Record<string, Step> = {};
  for (const move of moves) {
    const acts = (move.acts ?? []).filter((act) => NATIVE_FRAMES.has(act.frames));
    const hold = move.hold && heldPose(move.hold);
    if (acts.length === 0 && !hold) continue;
    for (const part of move.parts) {
      const step = (steps[part] ??= { acts: [] });
      step.acts.push(...acts);
      if (move.at) step.at = move.at;
      if (hold) step.hold = hold;
    }
  }
  return steps;
}

/// A pose that is kept, with every channel it moves and none it leaves be.
function heldPose({ s, ...pose }: Pose): Record<string, number> | undefined {
  const full: Record<string, number> = { ...pose } as Record<string, number>;
  if (s !== undefined) full.sx = full.sy = s;
  const moved = Object.entries(full).filter(([channel, value]) => REST[channel] !== value);
  return moved.length > 0 ? Object.fromEntries(moved) : undefined;
}

const literal = (value: unknown): string => JSON.stringify(value);

/// A step as source text, without what is the same as the default.
function stepSource(step: Step): string {
  const acts = step.acts.map((act) => {
    const out: Record<string, unknown> = { frames: act.frames, time: act.time };
    if (act.delay) out.delay = act.delay;
    if (act.loop) out.loop = true;
    if (act.ease !== "ease-in-out") out.ease = act.ease;
    if (act.times) out.times = act.times;
    return out;
  });
  const out: Record<string, unknown> = {};
  if (step.at) out.at = step.at;
  if (acts.length > 0) out.acts = acts;
  if (step.hold) out.hold = step.hold;
  return literal(out);
}

/// `frames.ts`: the keyframes the dances point at, once each.
export function framesSource(used: Set<string>): string {
  const entries = [...used]
    .sort()
    .map((name) => `  ${literal(name)}: ${literal(NATIVE_FRAMES.get(name))},`);
  return [
    "/// Written by `bun run motion` from `motion/`. Do not edit it by hand.",
    "",
    'import type { Keyframes } from "../dance.ts";',
    "",
    "export const FRAMES: Record<string, Keyframes> = {",
    ...entries,
    "};",
    "",
  ].join("\n");
}

/// One family's file: a `Dance` for each icon of it that has anything to do.
export function familySource(family: string, dances: [exportName: string, moves: Move[]][]) {
  const used = new Set<string>();
  const lines: string[] = [];
  for (const [exportName, moves] of dances) {
    const steps = stepsOf(moves);
    const names = Object.keys(steps);
    if (names.length === 0) continue;
    for (const step of Object.values(steps)) for (const act of step.acts) used.add(act.frames);
    lines.push(
      `export const ${exportName}: Dance = {`,
      ...names.map((part) => `  ${literal(part)}: ${stepSource(steps[part])},`),
      "};",
      "",
    );
  }
  const source =
    lines.length === 0
      ? ""
      : [
          `/// Written by \`bun run motion\` from \`motion/\`, for \`drawings/${family}.ts\`. Do not edit it by hand.`,
          "",
          'import type { Dance } from "../dance.ts";',
          "",
          ...lines,
        ].join("\n");
  return { source, used };
}
