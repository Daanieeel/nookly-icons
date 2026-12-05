/// <reference types="node" />
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ReactElement } from "react";
import { type ReactTestRendererJSON, act, create } from "react-test-renderer";
import { describe, expect, it } from "vitest";
import * as web from "./index.ts";
import * as native from "./native/index.ts";
import type { DuotoneIcon, DuotoneIconProps } from "./native/index.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Node = ReactTestRendererJSON;

/// What the icon turns into on the native side, as a tree of `react-native-svg` elements.
function draw(element: ReactElement): Node {
  return drawAll(element)[0];
}

function drawAll(element: ReactElement): Node[] {
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(element);
  });
  const tree = renderer.toJSON();
  renderer.unmount();
  const roots = Array.isArray(tree) ? tree : tree ? [tree] : [];
  if (roots.length === 0) throw new Error("expected an element");
  return roots;
}

const walk = (node: Node | string, visit: (node: Node) => void): void => {
  if (typeof node === "string") return;
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
};

const find = (root: Node, type: string): Node[] => {
  const found: Node[] = [];
  walk(root, (node) => {
    if (node.type === type) found.push(node);
  });
  return found;
};

const idsOf = (roots: Node[]) => {
  const ids: string[] = [];
  for (const root of roots)
    walk(root, (node) => {
      if (typeof node.props.id === "string") ids.push(node.props.id);
    });
  return ids;
};

const referencesOf = (roots: Node[]) => {
  const references: string[] = [];
  for (const root of roots)
    walk(root, (node) => {
      for (const value of Object.values(node.props)) {
        if (typeof value !== "string") continue;
        for (const match of value.matchAll(/url\(#([^)]+)\)/g)) references.push(match[1]);
      }
    });
  return references;
};

const fillsOf = (root: Node) => {
  const fills: string[] = [];
  walk(root, (node) => {
    for (const key of ["fill", "stroke"]) {
      if (typeof node.props[key] === "string") fills.push(node.props[key]);
    }
  });
  return fills;
};

const sorted = (names: string[]) => [...names].sort();

const ICONS = Object.entries(native).filter((entry) => entry[0].endsWith("Icon")) as [
  string,
  DuotoneIcon,
][];

const root = dirname(fileURLToPath(import.meta.url));

describe("the native set", () => {
  it("has the names the web set has, and no others", () => {
    expect(sorted(Object.keys(native))).toEqual(sorted(Object.keys(web)));
  });

  it("has a component for every drawing, family by family", async () => {
    const families = readdirSync(join(root, "native", "icons")).map((file) => file.slice(0, -3));
    expect(families.length).toBeGreaterThan(0);
    for (const family of families) {
      const drawings = Object.keys(await import(`./drawings/${family}.ts`)).filter((name) =>
        name.endsWith("Icon"),
      );
      const icons = Object.keys(await import(`./native/icons/${family}.ts`));
      expect(sorted(icons), family).toEqual(sorted(drawings));
      const onWeb = Object.keys(await import(`./icons/${family}.ts`));
      expect(sorted(onWeb), family).toEqual(sorted(drawings));
    }
  });

  it.each(ICONS)("draws %s", (_name, Icon) => {
    const svg = draw(<Icon />);
    expect(svg.type).toBe("Svg");
    expect(svg.props.viewBox).toBe("0 0 24 24");
    expect(
      find(svg, "Path").length + find(svg, "Rect").length + find(svg, "Circle").length,
    ).toBeGreaterThan(0);
  });

  it("draws every icon at each size, tone and theme without throwing", () => {
    const combinations: DuotoneIconProps[] = [
      { size: 16 },
      { size: 48 },
      { tone: "brand" },
      { tone: "brand", theme: "dark" },
      { color: "#3b82f6" },
      { title: "Named" },
    ];
    for (const [, Icon] of ICONS) {
      for (const props of combinations) {
        expect(() => draw(<Icon {...props} />)).not.toThrow();
      }
    }
  });

  it("only asks for elements react-native-svg has a native view for", () => {
    for (const [name, Icon] of ICONS) {
      const svg = draw(<Icon size={48} tone="brand" />);
      const types = new Set<string>();
      walk(svg, (node) => types.add(node.type));
      for (const type of types) expect(type, name).toMatch(/^(Svg|Defs|G|Rect|Circle|Path|Mask)$/);
    }
  });
});

describe("ids", () => {
  it("are unique between two copies of the same icon", () => {
    for (const [name, Icon] of ICONS) {
      const ids = idsOf(
        drawAll(
          <>
            <Icon />
            <Icon />
          </>,
        ),
      );
      expect(new Set(ids).size, name).toBe(ids.length);
    }
  });

  it("are all defined for what points at them", () => {
    for (const [name, Icon] of ICONS) {
      for (const tree of [draw(<Icon />), draw(<Icon tone="brand" />)]) {
        const ids = new Set(idsOf([tree]));
        for (const reference of referencesOf([tree])) {
          expect(ids.has(reference), `${name} ${reference}`).toBe(true);
        }
      }
    }
  });
});

describe("the props", () => {
  const { HomeIcon, LinuxIcon, WindowsIcon, AppleLogoIcon, ClockPlusIcon } = native;

  it("sizes the icon, and takes any other prop of the svg", () => {
    const svg = draw(<HomeIcon size={40} testID="home" />);
    expect(svg.props.width).toBe(40);
    expect(svg.props.height).toBe(40);
    expect(svg.props.testID).toBe("home");
  });

  it("is decoration unless it has a title", () => {
    expect(draw(<HomeIcon />).props.accessible).toBe(false);
    const named = draw(<HomeIcon title="Home" />);
    expect(named.props.accessible).toBe(true);
    expect(named.props.accessibilityRole).toBe("image");
    expect(named.props.accessibilityLabel).toBe("Home");
  });

  it("takes the colour it is given, which a drawing refers to as currentColor", () => {
    const svg = draw(<HomeIcon color="#3b82f6" />);
    expect(svg.props.color).toBe("#3b82f6");
    expect(fillsOf(svg)).toContain("currentColor");
  });

  it("paints a logo in its brand colours, and leaves other icons as they are", () => {
    expect(
      fillsOf(draw(<WindowsIcon tone="brand" />)).filter((fill) => fill.startsWith("#")).length,
    ).toBeGreaterThan(1);
    expect(fillsOf(draw(<AppleLogoIcon tone="brand" />))).toEqual(fillsOf(draw(<AppleLogoIcon />)));
    expect(fillsOf(draw(<HomeIcon tone="brand" />))).toEqual(fillsOf(draw(<HomeIcon />)));
    expect(fillsOf(draw(<LinuxIcon tone="brand" theme="dark" />))).toContain("#4B4B57");
    expect(fillsOf(draw(<LinuxIcon tone="brand" />))).toContain("#16161B");
  });

  it("has a badge on an icon that has one", () => {
    expect(find(draw(<ClockPlusIcon />), "Mask").map((mask) => String(mask.props.id))).toEqual(
      expect.arrayContaining([expect.stringMatching(/-clear$/)]),
    );
  });

  it("keeps the names of its parts, for a press animation to find", () => {
    const moves = new Set<string>();
    walk(draw(<HomeIcon />), (node) => {
      if (typeof node.props["data-move"] === "string") moves.add(node.props["data-move"]);
    });
    expect(moves.size).toBeGreaterThan(0);
  });
});

/// Every file a module reaches by its relative imports, and every package it names.
function reach(entry: string) {
  const files = new Set<string>();
  const packages = new Set<string>();
  const visit = (file: string) => {
    if (files.has(file)) return;
    files.add(file);
    const source = readFileSync(file, "utf8");
    const statements = [
      /^(?:import|export)\s+(?:type\s+)?(?:\*(?:\s+as\s+\w+)?|\{[^}]*\}|[\w$]+)(?:\s*,\s*\{[^}]*\})?\s+from\s*["']([^"']+)["']/gm,
      /^import\s*["']([^"']+)["']/gm,
      /\bimport\(\s*["']([^"']+)["']/g,
    ];
    for (const pattern of statements) {
      for (const [, specifier] of source.matchAll(pattern)) {
        if (specifier.startsWith(".")) visit(resolve(dirname(file), specifier));
        else packages.add(specifier);
      }
    }
  };
  visit(resolve(root, entry));
  return { files: [...files], packages: [...packages] };
}

describe("what each entry reaches", () => {
  const onWeb = reach("index.ts");
  const phone = reach("native/index.ts");

  it("leaves react-native-svg and react-native out of the web entry", () => {
    expect(onWeb.files.length).toBeGreaterThan(25);
    for (const name of onWeb.packages) {
      expect(name, "a package of the web entry").toMatch(/^react(\/jsx-runtime)?$/);
    }
    expect(onWeb.files.some((file) => file.includes("/native/"))).toBe(false);
  });

  it("leaves react-dom and the DOM out of the native entry", () => {
    expect(phone.files.length).toBeGreaterThan(25);
    for (const name of phone.packages) {
      expect(name, "a package of the native entry").toMatch(
        /^(react|react\/jsx-runtime|react-native-svg|react-native)$/,
      );
    }
    for (const file of phone.files) {
      const source = readFileSync(file, "utf8");
      expect(source, file).not.toMatch(/<(svg|g|path|rect|circle|defs|mask|title)[\s>/]/);
      expect(source, file).not.toMatch(/\b(document|window|navigator)\./);
      expect(source, file).not.toMatch(
        /className|HTMLElement|SVGElement|ComponentPropsWithoutRef<"svg">/,
      );
    }
    // The web's renderer is the one thing the two sides do not share.
    for (const name of ["frame.tsx", "icon.tsx", "parts.tsx", "solid-icon.tsx"]) {
      expect(phone.files.includes(join(root, name)), name).toBe(false);
    }
  });

  it("shares every drawing with the web", () => {
    const shared = phone.files.filter((file) => onWeb.files.includes(file));
    for (const name of ["drawing.ts", "geometry.ts"]) {
      expect(
        shared.some((file) => file.endsWith(`/src/${name}`)),
        name,
      ).toBe(true);
    }
    expect(shared.filter((file) => file.includes("/drawings/")).length).toBeGreaterThan(8);
  });

  it("uses no array method Hermes lacks", () => {
    for (const file of phone.files) {
      const source = readFileSync(file, "utf8");
      expect(source, file).not.toMatch(
        /\.(toSorted|toReversed|toSpliced|findLast|findLastIndex|with|groupBy)\(|Object\.groupBy|structuredClone|\.at\(/,
      );
    }
  });
});

describe("tree shaking", () => {
  it("marks every icon, on either side, as free of side effects", () => {
    for (const dir of ["icons", "native/icons"]) {
      for (const family of readdirSync(join(root, dir))) {
        const lines = readFileSync(join(root, dir, family), "utf8")
          .split("\n")
          .filter((line) => line.startsWith("export const "));
        expect(lines.length, family).toBeGreaterThan(0);
        for (const line of lines) expect(line, family).toContain("/* @__PURE__ */");
      }
    }
  });

  it("makes an icon from one drawing, so importing one does not draw the others", () => {
    const source = readFileSync(join(root, "native", "icons", "core.ts"), "utf8");
    expect(source).toMatch(/^import \* as drawings from "\.\.\/\.\.\/drawings\/core\.ts";$/m);
    expect(source).toMatch(/createDuotoneIcon\(\s*drawings\.CalendarIcon/);
  });
});

describe("the package", () => {
  const manifest = JSON.parse(readFileSync(join(root, "..", "package.json"), "utf8"));

  it("exports the native entry, and keeps the web ones", () => {
    expect(manifest.exports["."]).toBe("./src/index.ts");
    expect(manifest.exports["./icons/*"]).toBe("./src/icons/*.ts");
    expect(manifest.exports["./native"]).toBeDefined();
    expect(manifest.exports["./native/icons/*"]).toBeDefined();
  });

  it("asks for react-native-svg only as an optional peer", () => {
    expect(manifest.peerDependencies["react-native-svg"]).toBe(">=15.12.0");
    expect(manifest.peerDependenciesMeta["react-native-svg"]).toEqual({ optional: true });
    expect(manifest.dependencies).toBeUndefined();
  });
});
