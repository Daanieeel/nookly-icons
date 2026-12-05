/// <reference types="node" />
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { type ReactElement, Fragment } from "react";
import { type ReactTestRendererJSON, act, create } from "react-test-renderer";
import { describe, expect, it } from "vitest";
import * as web from "./index.ts";
import * as native from "./native/index.ts";
import { type GlassIcon, type GlassIconProps, GlassIconProvider } from "./native/index.ts";
import { lookFor } from "./palette.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Node = ReactTestRendererJSON;

/// What the icon turns into on the native side, as a tree of `react-native-svg` elements.
function draw(element: ReactElement): Node {
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(element);
  });
  const tree = renderer.toJSON();
  renderer.unmount();
  if (!tree || Array.isArray(tree)) throw new Error("expected one element");
  return tree;
}

function drawAll(element: ReactElement): Node[] {
  let renderer!: ReturnType<typeof create>;
  act(() => {
    renderer = create(element);
  });
  const tree = renderer.toJSON();
  renderer.unmount();
  return Array.isArray(tree) ? tree : tree ? [tree] : [];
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

const sorted = (names: string[]) => [...names].sort();

const ICONS = Object.entries(native).filter((entry) => entry[0].endsWith("Icon")) as [
  string,
  GlassIcon,
][];
const WEB_NAMES = sorted(Object.keys(web));

const root = dirname(fileURLToPath(import.meta.url));

describe("the native set", () => {
  it("has the names the web set has, and no others", () => {
    expect(sorted(Object.keys(native))).toEqual(WEB_NAMES);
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
      const web = Object.keys(await import(`./icons/${family}.ts`));
      expect(sorted(web), family).toEqual(sorted(drawings));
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
    const combinations: GlassIconProps[] = [
      { size: 16 },
      { size: 48 },
      { tone: "color", theme: "dark", strength: 1 },
      { tone: "brand" },
      { tone: "brand", theme: "dark", effects: true },
      { color: "#3b82f6", effects: false },
      { title: "Named", effects: true, strength: 0 },
    ];
    for (const [, Icon] of ICONS) {
      for (const props of combinations) {
        expect(() => draw(<Icon {...props} />)).not.toThrow();
      }
    }
  });

  it("never asks for feMorphology, which has no native view", () => {
    for (const [name, Icon] of ICONS) {
      const svg = draw(<Icon size={48} effects />);
      expect(find(svg, "FeMorphology"), name).toHaveLength(0);
      const types = new Set<string>();
      walk(svg, (node) => types.add(node.type));
      for (const type of types)
        expect(type, name).toMatch(
          /^(Svg|Defs|G|Rect|Circle|Path|LinearGradient|Stop|Mask|Filter|Fe\w+)$/,
        );
      expect(types.has("FeMorphology")).toBe(false);
    }
  });
});

describe("ids", () => {
  it("are unique between two copies of the same icon", () => {
    for (const [name, Icon] of ICONS) {
      const ids = idsOf(
        drawAll(
          <>
            <Icon size={48} />
            <Icon size={48} />
          </>,
        ),
      );
      expect(new Set(ids).size, name).toBe(ids.length);
    }
  });

  it("are unique between copies of a logo in its brand tone", () => {
    const { WindowsIcon, AppleLogoIcon } = native;
    const ids = idsOf(
      drawAll(
        <Fragment>
          <WindowsIcon tone="brand" />
          <WindowsIcon tone="brand" />
          <AppleLogoIcon tone="brand" />
        </Fragment>,
      ),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("are all defined for what points at them", () => {
    for (const [name, Icon] of ICONS) {
      const roots = [draw(<Icon size={48} effects />), draw(<Icon tone="brand" effects />)];
      for (const tree of roots) {
        const ids = new Set(idsOf([tree]));
        for (const reference of referencesOf([tree]))
          expect(ids.has(reference), `${name} ${reference}`).toBe(true);
      }
    }
  });
});

describe("light effects", () => {
  const filters = (element: ReactElement) => find(draw(element), "Filter").length;
  const { CalendarIcon } = native;

  it("are left out below 24 pixels, however the size is written", () => {
    for (const size of [12, 16, 23, "16", "20px", 23.9]) {
      expect(filters(<CalendarIcon size={size} />), String(size)).toBe(0);
    }
  });

  it("are drawn from 24 pixels up, and for a size that is not a number", () => {
    for (const size of [24, 32, 48, "2em", "100%"]) {
      expect(filters(<CalendarIcon size={size} />), String(size)).toBeGreaterThan(0);
    }
    expect(filters(<CalendarIcon />)).toBeGreaterThan(0);
  });

  it("can be asked for or left out, by the icon or for every icon inside a provider", () => {
    expect(filters(<CalendarIcon size={14} effects />)).toBeGreaterThan(0);
    expect(filters(<CalendarIcon size={48} effects={false} />)).toBe(0);
    expect(
      filters(
        <GlassIconProvider effects={false}>
          <CalendarIcon />
        </GlassIconProvider>,
      ),
    ).toBe(0);
    expect(
      filters(
        <GlassIconProvider effects={false}>
          <CalendarIcon effects />
        </GlassIconProvider>,
      ),
    ).toBeGreaterThan(0);
  });

  it("make the glass edge from a blur and a cut, not from morphology", () => {
    const rim = find(draw(<CalendarIcon />), "Filter").find((filter) =>
      idsOf([filter])[0].endsWith("-rim"),
    );
    expect(rim).toBeDefined();
    const kinds = (rim?.children ?? []).map((child) =>
      typeof child === "string" ? child : child.type,
    );
    expect(kinds).toContain("FeColorMatrix");
    expect(kinds).not.toContain("FeMorphology");
  });
});

describe("the props", () => {
  const { CalendarIcon, WindowsIcon, PlusIcon } = native;
  const stops = (element: ReactElement, suffix: string) => {
    const gradient = find(draw(element), "LinearGradient").find((node) =>
      String(node.props.id).endsWith(suffix),
    );
    return find(gradient as Node, "Stop").map((stop) => String(stop.props.stopColor));
  };

  it("sizes the icon, and takes any other prop of the svg", () => {
    const svg = draw(<CalendarIcon size={40} testID="calendar" />);
    expect(svg.props.width).toBe(40);
    expect(svg.props.height).toBe(40);
    expect(svg.props.testID).toBe("calendar");
  });

  it("is decoration unless it has a title", () => {
    expect(draw(<CalendarIcon />).props.accessible).toBe(false);
    const named = draw(<CalendarIcon title="Calendar" />);
    expect(named.props.accessible).toBe(true);
    expect(named.props.accessibilityRole).toBe("image");
    expect(named.props.accessibilityLabel).toBe("Calendar");
  });

  it("is neutral grey unless told otherwise, and has its own colour in the colour tone", () => {
    expect(stops(<CalendarIcon />, "-back")).toEqual(lookFor(null, "light", 0.25).back);
    expect(stops(<CalendarIcon tone="color" />, "-back")).not.toEqual(
      lookFor(null, "light", 0.25).back,
    );
  });

  it("takes any hex colour, which wins over the tone", () => {
    expect(stops(<CalendarIcon color="#3b82f6" />, "-back")).toEqual(
      stops(<CalendarIcon color="#3b82f6" tone="color" />, "-back"),
    );
    expect(stops(<CalendarIcon color="#3b82f6" />, "-back")[1]).toBe("#3b82f6");
  });

  it("has no text colour to follow, so currentColor stays neutral", () => {
    expect(stops(<CalendarIcon color="currentColor" />, "-back")).toEqual(
      stops(<CalendarIcon />, "-back"),
    );
    const everything = JSON.stringify(draw(<CalendarIcon color="currentColor" />));
    expect(everything).not.toContain("currentColor");
  });

  it("follows the theme, the strength and the provider, and props win", () => {
    expect(stops(<CalendarIcon theme="dark" />, "-back")).not.toEqual(
      stops(<CalendarIcon />, "-back"),
    );
    const provided = (
      <GlassIconProvider tone="color" theme="dark" strength={1}>
        <CalendarIcon />
      </GlassIconProvider>
    );
    expect(stops(provided, "-back")).toEqual(
      stops(<CalendarIcon tone="color" theme="dark" strength={1} />, "-back"),
    );
    expect(
      stops(
        <GlassIconProvider tone="color">
          <CalendarIcon tone="neutral" />
        </GlassIconProvider>,
        "-back",
      ),
    ).toEqual(lookFor(null, "light", 0.25).back);
  });

  it("paints a logo in its brand colours, and a badge on an icon that has one", () => {
    const logo = find(draw(<WindowsIcon tone="brand" />), "LinearGradient").filter((node) =>
      String(node.props.id).endsWith("-back"),
    );
    expect(logo.length).toBeGreaterThan(1);
    expect(find(draw(<PlusIcon />), "Mask").length).toBeGreaterThan(0);
    const Badged = native.ClockPlusIcon;
    expect(find(draw(<Badged />), "Mask").map((mask) => String(mask.props.id))).toEqual(
      expect.arrayContaining([expect.stringMatching(/-sign$/)]),
    );
  });

  it("keeps the names of its parts, for a press animation to find", () => {
    const moves = new Set<string>();
    walk(draw(<CalendarIcon />), (node) => {
      if (typeof node.props["data-move"] === "string") moves.add(node.props["data-move"]);
    });
    expect([...moves]).toEqual(expect.arrayContaining(["rings", "page"]));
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
  const web = reach("index.ts");
  const phone = reach("native/index.ts");

  it("leaves react-native-svg and react-native out of the web entry", () => {
    expect(web.files.length).toBeGreaterThan(25);
    for (const name of web.packages) {
      expect(name, "a package of the web entry").toMatch(/^react(\/jsx-runtime)?$/);
    }
    expect(web.files.some((file) => file.includes("/native/"))).toBe(false);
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
      expect(source, file).not.toMatch(
        /<(svg|g|path|rect|circle|defs|mask|filter|linearGradient|stop|title)[\s>/]/,
      );
      expect(source, file).not.toMatch(/\b(document|window|navigator)\./);
      expect(source, file).not.toMatch(
        /className|HTMLElement|SVGElement|ComponentPropsWithoutRef<"svg">/,
      );
    }
    // The web's renderer is the one thing the two sides do not share.
    for (const name of ["frame.tsx", "glass-icon.tsx", "parts.tsx", "badge.tsx"]) {
      expect(phone.files.includes(join(root, name)), name).toBe(false);
    }
  });

  it("shares every drawing, and the palette, with the web", () => {
    const shared = phone.files.filter((file) => web.files.includes(file));
    for (const name of ["drawing.ts", "geometry.ts", "palette.ts", "plan.ts", "options.ts"]) {
      expect(
        shared.some((file) => file.endsWith(`/src/${name}`)),
        name,
      ).toBe(true);
    }
    expect(shared.filter((file) => file.includes("/drawings/")).length).toBeGreaterThan(10);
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
  const families = readdirSync(join(root, "native", "icons"));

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
    expect(families.length).toBeGreaterThan(0);
  });

  it("makes an icon from one drawing, so importing one does not draw the others", () => {
    const source = readFileSync(join(root, "native", "icons", "core.ts"), "utf8");
    expect(source).toMatch(/^import \* as drawings from "\.\.\/\.\.\/drawings\/core\.ts";$/m);
    expect(source).toMatch(/createGlassIcon\(\s*drawings\.CalendarIcon/);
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
