/// The press motion of an icon, for a phone: what `motion.css` does on hover, without a
/// stylesheet. A motion is written once, in `motion/`, as numbers; `bun run motion` writes the
/// numbers of every icon to `motion/*.ts` here, and this file plays them.
///
/// Nothing here draws. A `Dancer` finds the parts of a picture by their names (the `data-move`
/// of the groups they sit in) and moves them by setting a matrix on each, on every frame, from
/// the JS thread. That is cheap for the one icon that is pressed, and costs nothing for every
/// icon that is not asked to move.

import { createContext, useEffect, useMemo } from "react";

/// How much every bounce is exaggerated, as `--glass-spring` in the stylesheet.
export const SPRING = 0.75;

export type Channel = "x" | "y" | "r" | "kx" | "ky" | "sx" | "sy" | "dy" | "across" | "along" | "o";

/// A value as where it lies and how far it bounces from there, which the spring scales.
export type Bounce = readonly [base: number, away: number];

/// What a performance does, as numbers: for every stop, from 0 to 1, the channels it sets.
export type Keyframes = readonly (readonly [
  at: number,
  channels: Partial<Record<Channel, Bounce>>,
])[];

/// One performance of some keyframes.
export interface Act {
  frames: string;
  /// Seconds for one go.
  time: number;
  delay?: number;
  /// Goes on for as long as the icon is pressed.
  loop?: boolean;
  ease?: string;
  times?: number;
}

/// What a part of a drawing does when pressed.
export interface Step {
  /// The point it turns and grows around. The middle of the grid if left out.
  at?: readonly [number, number];
  acts?: readonly Act[];
  /// The pose it keeps for as long as the icon is pressed, and eases back from.
  hold?: Partial<Record<Channel, number>>;
}

/// The motion of one drawing: its parts, by name.
export type Dance = Readonly<Record<string, Step>>;

const REST: Record<Channel, number> = {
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
  o: 1,
};

const SCALES = new Set<Channel>(["sx", "sy", "across", "along"]);

/// `cubic-bezier(x1, y1, x2, y2)` as a function of time, solved by bisection.
function bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const at = (a: number, b: number, s: number) =>
    3 * (1 - s) * (1 - s) * s * a + 3 * (1 - s) * s * s * b + s * s * s;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    for (let step = 0; step < 24; step += 1) {
      const middle = (low + high) / 2;
      if (at(x1, x2, middle) < x) low = middle;
      else high = middle;
    }
    return at(y1, y2, (low + high) / 2);
  };
}

const EASES: Record<string, (t: number) => number> = {
  "ease-in-out": bezier(0.42, 0, 0.58, 1),
  "ease-out": bezier(0, 0, 0.58, 1),
  linear: (t) => t,
  // Holds its value until the end of the stretch.
  "steps(1)": (t) => (t < 1 ? 0 : 1),
};

/// The channels of one frame of a performance, `progress` of the way through it.
export function sample(
  frames: Keyframes,
  progress: number,
  ease: string,
  spring: number,
): Partial<Record<Channel, number>> {
  const shape = EASES[ease] ?? EASES["ease-in-out"];
  const out: Partial<Record<Channel, number>> = {};
  const used = new Set<Channel>();
  for (const [, channels] of frames) {
    for (const key of Object.keys(channels) as Channel[]) used.add(key);
  }
  for (const channel of used) {
    // A keyframe that leaves a channel out does not speak for it.
    const stops: [number, number][] = [];
    for (const [at, channels] of frames) {
      const bounce = channels[channel];
      if (!bounce) continue;
      const [base, away] = bounce;
      const sum = base + spring * away;
      // A strong spring must not turn a shape inside out.
      const floored =
        SCALES.has(channel) && away <= -0.3 * (Math.abs(base) || 1) ? Math.max(0.1, sum) : sum;
      stops.push([at, floored]);
    }
    if (stops.length === 0) continue;
    let value = stops[stops.length - 1][1];
    if (progress <= stops[0][0]) value = stops[0][1];
    else {
      for (let at = 1; at < stops.length; at += 1) {
        const [from, a] = stops[at - 1];
        const [to, b] = stops[at];
        if (progress <= to) {
          const local = to === from ? 1 : (progress - from) / (to - from);
          value = a + (b - a) * shape(local);
          break;
        }
      }
    }
    out[channel] = value;
  }
  return out;
}

/// How far through one go of `act` it is `seconds` after the icon was pressed, or null if it
/// has not begun or is over.
export function progressOf(act: Act, seconds: number): number | null {
  const local = seconds - (act.delay ?? 0);
  if (local < 0) return null;
  const total = act.loop ? Number.POSITIVE_INFINITY : act.time * (act.times ?? 1);
  if (local >= total) return null;
  return (local % act.time) / act.time;
}

export type Matrix = [number, number, number, number, number, number];

const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];

/// `a` then `b`, as the transform list of a stylesheet reads: the right one acts first.
const times = (a: Matrix, b: Matrix): Matrix => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4],
  a[1] * b[4] + a[3] * b[5] + a[5],
];

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/// The matrix of a pose, turning and growing around `at`, in the order `kit.ts` writes a
/// transform: move, turn, drop, skew, scale, then stretch along a diagonal.
export function matrixOf(
  pose: Partial<Record<Channel, number>>,
  at: readonly [number, number] = [12, 12],
): Matrix {
  const get = (channel: Channel) => pose[channel] ?? REST[channel];
  const turn = (degrees: number): Matrix => {
    const cos = Math.cos(radians(degrees));
    const sin = Math.sin(radians(degrees));
    return [cos, sin, -sin, cos, 0, 0];
  };
  let matrix: Matrix = [1, 0, 0, 1, at[0], at[1]];
  matrix = times(matrix, [1, 0, 0, 1, get("x"), get("y")]);
  matrix = times(matrix, turn(get("r")));
  matrix = times(matrix, [1, 0, 0, 1, 0, get("dy")]);
  matrix = times(matrix, [1, 0, Math.tan(radians(get("kx"))), 1, 0, 0]);
  matrix = times(matrix, [1, Math.tan(radians(get("ky"))), 0, 1, 0, 0]);
  matrix = times(matrix, [get("sx"), 0, 0, get("sy"), 0, 0]);
  if (get("across") !== 1 || get("along") !== 1) {
    matrix = times(matrix, turn(45));
    matrix = times(matrix, [get("across"), 0, 0, get("along"), 0, 0]);
    matrix = times(matrix, turn(-45));
  }
  return times(matrix, [1, 0, 0, 1, -at[0], -at[1]]);
}

/// How long a held pose takes to ease back once the icon is let go, as in the stylesheet.
const LET_GO = 0.28;

/// What a node of a picture can be told: `react-native-svg` elements take a matrix and an
/// opacity this way, without a render.
export interface Settable {
  setNativeProps(props: { matrix?: number[]; opacity?: number }): void;
}

interface Slot {
  step: Step;
  nodes: Set<Settable>;
  ref: (node: Settable | null) => void;
}

/// Plays a `Dance` on the parts of one picture. Every copy of a part (the mask has one, the
/// glass another) registers itself under the part's name and moves with the rest.
export class Dancer {
  private readonly slots = new Map<string, Slot>();
  private pressed = false;
  /// Pressed at least once, and not yet back at rest.
  private active = false;
  private since = 0;
  private letGoAt = 0;
  private frame: number | undefined;

  constructor(
    private readonly dance: Dance,
    private readonly keyframes: Readonly<Record<string, Keyframes>>,
    private readonly still: () => boolean = () => false,
    private readonly spring = SPRING,
  ) {}

  /// A ref for a group that carries the name of a part, or nothing for a part that has no
  /// motion, so it costs nothing.
  hook(name: string): ((node: Settable | null) => void) | undefined {
    const step = this.dance[name];
    if (!step || (!step.acts?.length && !step.hold)) return undefined;
    let slot = this.slots.get(name);
    if (!slot) {
      const nodes = new Set<Settable>();
      slot = {
        step,
        nodes,
        // One ref for every copy: a node asks to leave by being given null, so it is
        // remembered by being the last one seen.
        ref: (node) => {
          if (node) nodes.add(node);
        },
      };
      this.slots.set(name, slot);
    }
    return slot.ref;
  }

  press(now: number = this.now()): void {
    if (this.pressed || this.still()) return;
    this.pressed = true;
    this.active = true;
    this.since = now;
    this.run();
  }

  release(now: number = this.now()): void {
    if (!this.pressed) return;
    this.pressed = false;
    this.letGoAt = now;
    this.run();
  }

  dispose(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.frame = undefined;
    this.slots.clear();
  }

  private now() {
    return typeof performance === "undefined" ? Date.now() : performance.now();
  }

  private run() {
    if (this.frame !== undefined) return;
    this.frame = requestAnimationFrame((time) => {
      this.frame = undefined;
      this.draw(time);
    });
  }

  /// One frame at `now` (milliseconds). Public so a test can step through time.
  draw(now: number): boolean {
    if (!this.active) return false;
    const seconds = Math.max(0, (now - this.since) / 1000);
    // How far a held pose is held: all the way while pressed, and eased back after.
    const letGo = (now - this.letGoAt) / 1000 / LET_GO;
    const on = this.pressed ? 1 : 1 - EASE_BACK(this.spring)(Math.min(1, Math.max(0, letGo)));
    let busy = false;
    for (const slot of this.slots.values()) {
      const { step, nodes } = slot;
      let pose: Partial<Record<Channel, number>> | undefined;
      if (this.pressed) {
        for (const act of step.acts ?? []) {
          // Still to come, or going on: the next frame is needed.
          if (act.loop || seconds < (act.delay ?? 0) + act.time * (act.times ?? 1)) busy = true;
          const progress = progressOf(act, seconds);
          const frames = this.keyframes[act.frames];
          if (progress === null || !frames) continue;
          // Of the performances at once, the last that has begun wins.
          pose = sample(frames, progress, act.ease ?? "ease-in-out", this.spring);
        }
      }
      if (!pose && step.hold) {
        const held: Partial<Record<Channel, number>> = {};
        for (const key of Object.keys(step.hold) as Channel[]) {
          held[key] = REST[key] + on * ((step.hold[key] ?? REST[key]) - REST[key]);
        }
        pose = held;
      }
      const matrix = pose ? matrixOf(pose, step.at) : IDENTITY;
      const opacity = pose?.o ?? 1;
      for (const node of nodes) node.setNativeProps({ matrix, opacity });
    }
    const settling =
      !this.pressed && letGo < 1 && [...this.slots.values()].some((s) => s.step.hold);
    if (this.pressed ? busy : settling) this.run();
    else if (!this.pressed) this.active = false;
    return busy || settling;
  }
}

const EASE_BACK = (spring: number) => bezier(0.3, 1 + spring * 0.6, 0.5, 1);

/// The dancer of the picture around, for the groups that carry the names of its parts.
export const DanceContext = createContext<Dancer | undefined>(undefined);

/// A dancer for one icon, if it has a motion and is asked to move: the `pressed` prop was given.
/// An icon that is not asked to move gets none, and so costs nothing.
export function useDancer(
  dance: Dance | undefined,
  pressed: boolean | undefined,
  keyframes: Readonly<Record<string, Keyframes>>,
  still: () => boolean,
): Dancer | undefined {
  const asked = pressed !== undefined;
  // SAFETY: `keyframes` and `still` are module level, and never change.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const dancer = useMemo(
    () => (dance && asked ? new Dancer(dance, keyframes, still) : undefined),
    [dance, asked],
  );
  useEffect(() => {
    if (!dancer) return;
    if (pressed) dancer.press();
    else dancer.release();
  }, [dancer, pressed]);
  useEffect(() => () => dancer?.dispose(), [dancer]);
  return dancer;
}
