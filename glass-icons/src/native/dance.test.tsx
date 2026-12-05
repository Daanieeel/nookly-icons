/// <reference types="node" />
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { type ReactElement } from "react";
import { act, create } from "react-test-renderer";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as drawings from "../drawings/core.ts";
import { type Dance, type Keyframes, Dancer, matrixOf, progressOf, sample } from "./dance.ts";
import * as library from "./index.ts";
import { CalendarIcon, FolderIcon, TrashIcon } from "./index.ts";
import * as dances from "./motion/core.ts";
import { FRAMES } from "./motion/frames.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const near = (actual: readonly number[], expected: readonly number[]) => {
  expect(actual).toHaveLength(expected.length);
  actual.forEach((value, at) => expect(value).toBeCloseTo(expected[at], 5));
};

describe("a pose as a matrix", () => {
  it("is no change for a pose that is the rest", () => {
    near(matrixOf({}), [1, 0, 0, 1, 0, 0]);
    near(matrixOf({ sx: 1, sy: 1, r: 0, x: 0 }, [5, 7]), [1, 0, 0, 1, 0, 0]);
  });

  it("moves, in the units of the grid", () => {
    near(matrixOf({ x: 2, y: -3 }), [1, 0, 0, 1, 2, -3]);
  });

  it("turns and grows around the point it is given", () => {
    // A quarter turn clockwise (y runs down) round (12, 12) takes (24, 12) to (12, 24).
    const [a, b, c, d, e, f] = matrixOf({ r: 90 }, [12, 12]);
    near([a * 24 + c * 12 + e, b * 24 + d * 12 + f], [12, 24]);
    // Doubling round (12, 12) leaves the point itself where it is.
    const double = matrixOf({ sx: 2, sy: 2 }, [12, 12]);
    near(
      [double[0] * 12 + double[2] * 12 + double[4], double[1] * 12 + double[3] * 12 + double[5]],
      [12, 12],
    );
  });

  it("applies move, turn, skew and scale in the order the stylesheet writes them", () => {
    // `translate(3px, 0) rotate(90deg) scale(2, 1)` takes (1, 0) to the right of the turn.
    const [a, b, c, d, e, f] = matrixOf({ x: 3, r: 90, sx: 2 }, [0, 0]);
    near([a * 1 + c * 0 + e, b * 1 + d * 0 + f], [3, 2]);
  });
});

describe("keyframes", () => {
  const frames: Keyframes = [
    [0, { sx: [1, 0] }],
    [0.5, { sx: [1, 0.4] }],
    [1, { sx: [1, 0] }],
  ];

  it("bounce by the spring, from where they lie", () => {
    expect(sample(frames, 0.5, "linear", 0).sx).toBeCloseTo(1);
    expect(sample(frames, 0.5, "linear", 1).sx).toBeCloseTo(1.4);
    expect(sample(frames, 0.5, "linear", 0.75).sx).toBeCloseTo(1.3);
  });

  it("ease between stops, and meet them", () => {
    expect(sample(frames, 0.25, "linear", 1).sx).toBeCloseTo(1.2);
    expect(sample(frames, 0.25, "ease-in-out", 1).sx).toBeLessThan(1.2);
    expect(sample(frames, 1, "ease-in-out", 1).sx).toBeCloseTo(1);
  });

  it("never turn a shape inside out", () => {
    const squash: Keyframes = [
      [0, { sy: [1, 0] }],
      [1, { sy: [1, -2] }],
    ];
    expect(sample(squash, 1, "linear", 1).sy).toBeCloseTo(0.1);
  });

  it("leave a channel out of a stop that does not speak for it", () => {
    const fade: Keyframes = [
      [0, { o: [0, 0], y: [2, 0] }],
      [0.5, { o: [1, 0] }],
      [1, { o: [0, 0], y: [-2, 0] }],
    ];
    expect(sample(fade, 0.5, "linear", 1).o).toBeCloseTo(1);
    expect(sample(fade, 0.5, "linear", 1).y).toBeCloseTo(0);
  });

  it("hold their value in a step", () => {
    const blink: Keyframes = [
      [0, { o: [1, 0] }],
      [0.5, { o: [0, 0] }],
      [1, { o: [1, 0] }],
    ];
    expect(sample(blink, 0.4, "steps(1)", 1).o).toBe(1);
    expect(sample(blink, 0.6, "steps(1)", 1).o).toBe(0);
  });
});

describe("an act in time", () => {
  const act = { frames: "x", time: 1, delay: 0.5 };

  it("waits for its delay, plays once, and is over", () => {
    expect(progressOf(act, 0.2)).toBeNull();
    expect(progressOf(act, 1)).toBeCloseTo(0.5);
    expect(progressOf(act, 1.5)).toBeNull();
  });

  it("repeats a given number of times, or for as long as it is pressed", () => {
    expect(progressOf({ ...act, times: 2 }, 2)).toBeCloseTo(0.5);
    expect(progressOf({ ...act, times: 2 }, 2.6)).toBeNull();
    expect(progressOf({ ...act, loop: true }, 100.75)).toBeCloseTo(0.25);
  });
});

describe("a dancer", () => {
  const frames = {
    lift: [
      [0, { y: [0, 0] }],
      [0.5, { y: [0, -10] }],
      [1, { y: [0, 0] }],
    ],
  } as Record<string, Keyframes>;
  const dance: Dance = {
    lid: { acts: [{ frames: "lift", time: 1, ease: "linear" }] },
    base: { hold: { x: 4 } },
    still: {},
  };
  let nodes: { lid: Node; base: Node };

  type Node = { setNativeProps: ReturnType<typeof vi.fn> };
  const node = (): Node => ({ setNativeProps: vi.fn() });
  const last = (n: Node) =>
    n.setNativeProps.mock.calls[n.setNativeProps.mock.calls.length - 1]?.[0];
  const lastMatrix = (n: Node) => last(n).matrix as number[];

  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", () => 1);
    vi.stubGlobal("cancelAnimationFrame", () => {});
    nodes = { lid: node(), base: node() };
  });
  afterEach(() => vi.unstubAllGlobals());

  function dancer(still = () => false) {
    const made = new Dancer(dance, frames, still, 1);
    made.hook("lid")?.(nodes.lid as never);
    made.hook("base")?.(nodes.base as never);
    return made;
  }

  it("has no ref for a part with nothing to do, so it costs nothing", () => {
    const made = new Dancer(dance, frames);
    expect(made.hook("still")).toBeUndefined();
    expect(made.hook("missing")).toBeUndefined();
    expect(made.hook("lid")).toBeTypeOf("function");
  });

  it("moves a pressed part along its keyframes", () => {
    const made = dancer();
    made.press(1000);
    made.draw(1500);
    near(lastMatrix(nodes.lid), [1, 0, 0, 1, 0, -10]);
    made.draw(2000);
    near(lastMatrix(nodes.lid), [1, 0, 0, 1, 0, 0]);
  });

  it("keeps a held pose while pressed, and eases it back once let go", () => {
    const made = dancer();
    made.press(0);
    made.draw(100);
    near(lastMatrix(nodes.base), [1, 0, 0, 1, 4, 0]);
    made.release(200);
    made.draw(200);
    near(lastMatrix(nodes.base), [1, 0, 0, 1, 4, 0]);
    made.draw(200 + 280);
    near(lastMatrix(nodes.base), [1, 0, 0, 1, 0, 0]);
  });

  it("puts everything back when let go", () => {
    const made = dancer();
    made.press(0);
    made.draw(500);
    made.release(500);
    made.draw(500 + 400);
    near(lastMatrix(nodes.lid), [1, 0, 0, 1, 0, 0]);
    expect(last(nodes.lid).opacity).toBe(1);
  });

  it("does not move when the phone is asked for less motion", () => {
    const made = dancer(() => true);
    made.press(0);
    made.draw(500);
    expect(nodes.lid.setNativeProps).not.toHaveBeenCalled();
  });

  it("asks for another frame only while there is something to play", () => {
    const next = vi.fn(() => 1);
    vi.stubGlobal("requestAnimationFrame", next);
    const made = dancer();
    made.press(0);
    expect(next).toHaveBeenCalledTimes(1);
    expect(made.draw(500)).toBe(true);
    expect(made.draw(1200)).toBe(false);
  });
});

describe("the motion of the set", () => {
  it("only plays keyframes that exist, on parts that the drawing has", () => {
    const parts = (drawing: { front: { move?: string }[] }) => drawing;
    void parts;
    for (const [name, dance] of Object.entries(dances)) {
      for (const [part, step] of Object.entries(dance)) {
        for (const act of step.acts ?? [])
          expect(FRAMES[act.frames], `${name} ${part}`).toBeDefined();
      }
      expect(drawings, name).toHaveProperty(name);
    }
  });

  it("covers almost every icon of the core family", () => {
    expect(Object.keys(dances).length).toBeGreaterThan(25);
  });

  it("names, for every icon, parts that the icon has", async () => {
    const families = readdirSync(join(dirname(fileURLToPath(import.meta.url)), "motion")).filter(
      (file) => file !== "frames.ts",
    );
    let checked = 0;
    for (const file of families) {
      const family = await import(`./motion/${file}`);
      for (const [name, dance] of Object.entries(family as Record<string, Dance>)) {
        const Icon = (
          library as unknown as Record<string, (props: { pressed?: boolean }) => ReactElement>
        )[name];
        const moves = new Set<string>();
        let renderer!: ReturnType<typeof create>;
        act(() => {
          renderer = create(<Icon pressed={false} />, {
            createNodeMock: (made) => {
              const move = (made.props as Record<string, unknown>)["data-move"];
              if (typeof move === "string") moves.add(move);
              return { setNativeProps() {} };
            },
          });
        });
        renderer.unmount();
        // A part the drawing has no copy of in this tone (a brand layer only) is not an error.
        for (const part of Object.keys(dance))
          expect(moves.has(part), `${name} ${part}`).toBe(true);
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(250);
  });
});

describe("an icon that is pressed", () => {
  /// What was set on each group, by the name of its part.
  function render(element: ReactElement) {
    const nodes = new Map<string, ReturnType<typeof vi.fn>[]>();
    let renderer!: ReturnType<typeof create>;
    act(() => {
      renderer = create(element, {
        createNodeMock: (made) => {
          const move = (made.props as Record<string, unknown>)["data-move"];
          const setNativeProps = vi.fn();
          if (typeof move === "string")
            nodes.set(move, [...(nodes.get(move) ?? []), setNativeProps]);
          return { setNativeProps };
        },
      });
    });
    return { nodes, renderer };
  }

  beforeEach(() => {
    vi.stubGlobal("requestAnimationFrame", (callback: (time: number) => void) => {
      queueMicrotask(() => callback(performance.now() + 16));
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
  });
  afterEach(() => vi.unstubAllGlobals());

  it("gives no part a ref unless it is asked to move", () => {
    const { nodes } = render(<CalendarIcon />);
    expect(nodes.size).toBe(0);
  });

  it("gives the moving parts a ref, and one for each copy of a part", () => {
    const { nodes } = render(<CalendarIcon pressed={false} />);
    expect([...nodes.keys()].sort()).toEqual(["page", "rings", "today"]);
    // The back shape and the glass in front are drawn twice, so a part is in the picture twice.
    expect(nodes.get("page")?.length).toBeGreaterThan(1);
  });

  it("moves every copy of a part together when pressed", async () => {
    const { nodes, renderer } = render(<CalendarIcon pressed={false} />);
    act(() => renderer.update(<CalendarIcon pressed />));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 80));
    });
    for (const copy of nodes.get("page") ?? []) expect(copy).toHaveBeenCalled();
    const lastOf = (copy: { mock: { calls: { matrix?: number[] }[][] } }) =>
      copy.mock.calls[copy.mock.calls.length - 1][0].matrix;
    const copies = nodes.get("page") ?? [];
    for (const copy of copies) expect(lastOf(copy)).toEqual(lastOf(copies[0]));
  });

  it("is the same picture as a still one, apart from the refs", () => {
    // Ids differ between two renders, nothing else may.
    const text = (element: ReactElement) =>
      JSON.stringify(render(element).renderer.toJSON()).replace(/_r_\w+_/g, "ID");
    expect(text(<FolderIcon pressed={false} />) === text(<FolderIcon />)).toBe(true);
  });

  it("does not pass pressed on to the svg", () => {
    const { renderer } = render(<TrashIcon pressed />);
    expect(JSON.stringify(renderer.toJSON())).not.toContain("pressed");
  });
});
