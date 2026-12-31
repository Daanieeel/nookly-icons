import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createPebbleIcon } from "./icon.tsx";
import * as library from "./index.ts";
import { rect } from "./parts.tsx";
import {
  CalendarPlusIcon,
  HomeIcon,
  CsvIcon,
  SearchIcon,
  StackIcon,
  type PebbleIcon,
} from "./index.ts";

afterEach(cleanup);

const FAMILIES = [
  "arrows",
  "calendar",
  "core",
  "devices",
  "documents",
  "editor",
  "interface",
  "symbols",
  "world",
];

const ICONS = Object.entries(library).filter((entry): entry is [string, PebbleIcon] =>
  entry[0].endsWith("Icon"),
);

function svgOf(node: React.ReactElement): SVGSVGElement {
  const { container } = render(node);
  const svg = container.querySelector("svg");
  if (!svg) throw new Error("no svg");
  return svg;
}

describe("the set", () => {
  it("has the drawings it advertises", () => {
    expect(ICONS).toHaveLength(375);
    expect(ICONS.map(([name]) => name)).toEqual(expect.arrayContaining(["HomeIcon", "TagIcon"]));
  });

  it("has every family at its own path as well", async () => {
    for (const family of FAMILIES) {
      const icons = Object.keys(await import(`./icons/${family}.ts`));
      expect(icons.length).toBeGreaterThan(0);
      for (const name of icons) expect(library).toHaveProperty(name);
    }
  });

  it.each(ICONS)("%s draws something on the 24 grid", (_name, Icon) => {
    const svg = svgOf(<Icon />);
    expect(svg.getAttribute("viewBox")).toBe("0 0 24 24");
    expect(svg.querySelectorAll("rect, circle, path").length).toBeGreaterThan(0);
  });

  it.each(ICONS)("%s only points at ids that exist", (_name, Icon) => {
    const { container } = render(<Icon />);
    const used = [...container.innerHTML.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]);
    for (const id of used) expect(container.querySelector(`[id="${id}"]`)).not.toBeNull();
  });

  it("gives two copies of an icon ids of their own", () => {
    const { container } = render(
      <>
        <CalendarPlusIcon />
        <CalendarPlusIcon />
      </>,
    );
    const ids = [...container.querySelectorAll("[id]")].map((node) => node.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("an icon", () => {
  it("is 24 pixels wide by default and takes a size", () => {
    expect(svgOf(<HomeIcon />).getAttribute("width")).toBe("24");
    expect(svgOf(<HomeIcon size={40} />).getAttribute("height")).toBe("40");
    expect(svgOf(<HomeIcon size="2em" />).getAttribute("width")).toBe("2em");
  });

  it("is decoration until it has a title", () => {
    expect(svgOf(<HomeIcon />).getAttribute("aria-hidden")).toBe("true");
    render(<SearchIcon title="Search" />);
    expect(screen.getByRole("img", { name: "Search" })).toBeTruthy();
  });

  it("draws in the colour of the text around it, or one it is given", () => {
    const svg = svgOf(<HomeIcon />);
    expect(svg.innerHTML).toContain("currentColor");
    expect(svgOf(<HomeIcon color="#3b82f6" />).getAttribute("color")).toBe("#3b82f6");
  });

  it("passes other attributes to the svg", () => {
    const svg = svgOf(<HomeIcon className="nav" data-testid="home" />);
    expect(svg.getAttribute("class")).toBe("nav");
    expect(svg.getAttribute("data-testid")).toBe("home");
  });

  it("cuts a gap between its layers and cuts its marks through", () => {
    const svg = svgOf(<CalendarPlusIcon />);
    for (const part of ["behind", "mark"]) {
      expect(svg.querySelector(`mask[id*="-${part}"]`)).not.toBeNull();
    }
  });

  it("fills a sign only when it is closed, so an open one keeps its corners", () => {
    const fillOf = (sign: string) => {
      const Icon = createPebbleIcon({ name: "signed", front: [], badge: { sign } });
      return svgOf(<Icon />).querySelector("mask path")?.getAttribute("fill");
    };
    expect(fillOf("M14.6 17.8l2 2 3.8-4")).toBe("none");
    expect(fillOf("M14.4 20.8l.7-2.8 4-4 2.1 2.1-4 4Z")).toBe("#000");
  });

  it("keeps clear of its badge", () => {
    const Badged = createPebbleIcon({
      name: "badged",
      front: [rect(2, 2, 14, 14, 4)],
      badge: { sign: "M14.4 17.6h6.4" },
    });
    const svg = svgOf(<Badged />);
    for (const part of ["clear", "sign"]) {
      expect(svg.querySelector(`mask[id*="-${part}"]`)).not.toBeNull();
    }
  });

  it("cuts a gap between the sheets of a stack", () => {
    const svg = svgOf(<StackIcon />);
    expect(svg.querySelectorAll('mask[id*="-behind-"]').length).toBeGreaterThan(1);
  });
});

describe("the brand tone", () => {
  const fills = (svg: SVGSVGElement) =>
    [...svg.querySelectorAll("[fill]")].map((node) => node.getAttribute("fill"));

  it("paints a file type in the colour of its type", () => {
    expect(fills(svgOf(<CsvIcon tone="brand" />))).toContain("#0D9488");
    expect(fills(svgOf(<CsvIcon />))).not.toContain("#0D9488");
  });

  it("uses a lighter colour on a dark surface", () => {
    expect(fills(svgOf(<CsvIcon tone="brand" theme="dark" />))).toContain("#2DD4BF");
  });

  it("leaves every other icon in the colour of the text", () => {
    expect(fills(svgOf(<HomeIcon tone="brand" />))).toEqual(fills(svgOf(<HomeIcon />)));
  });

  it("does not hand its props on to the svg", () => {
    const svg = svgOf(<CsvIcon tone="brand" theme="dark" />);
    expect(svg.hasAttribute("tone")).toBe(false);
    expect(svg.hasAttribute("theme")).toBe(false);
  });
});
