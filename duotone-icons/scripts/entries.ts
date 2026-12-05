// Writes the files that turn every drawing into a component, once for the web (`src/icons/`)
// and once for the phone (`src/native/icons/`). A drawing is written in `src/drawings/` and
// nowhere else, so an icon added there only needs `bun run entries` to reach both. A test fails
// if the files are out of date.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const drawings = join(root, "src", "drawings");

/// The drawings of a family file, by the name their icon has, and whether they are solid.
async function drawingsOf(family: string): Promise<{ name: string; solid: boolean }[]> {
  const module = await import(join(drawings, `${family}.ts`));
  return Object.keys(module)
    .filter((name) => name.endsWith("Icon"))
    .map((name) => ({ name, solid: Boolean(module[name].solid) }));
}

/// The icons of a family that move when pressed, from the tables `bun run motion` wrote.
async function dancesOf(family: string): Promise<Set<string>> {
  const file = join(root, "src", "native", "motion", `${family}.ts`);
  return existsSync(file) ? new Set(Object.keys(await import(file))) : new Set();
}

const families = readdirSync(drawings)
  .filter((file) => file.endsWith(".ts"))
  .map((file) => file.slice(0, -3));

/// One line per icon, wrapped the way the formatter wraps it, so the files stay as it leaves them.
const entry = (name: string, create: string, dance: boolean) => {
  const call = dance
    ? `${create}(drawings.${name}, dances.${name})`
    : `${create}(drawings.${name})`;
  const line = `export const ${name} = /* @__PURE__ */ ${call};`;
  if (line.length <= 100) return line;
  const args = dance ? `\n  drawings.${name},\n  dances.${name},\n` : `\n  drawings.${name},\n`;
  return `export const ${name} = /* @__PURE__ */ ${create}(${args});`;
};

const TARGETS = [
  { dir: join(root, "src", "icons"), up: "..", native: false },
  { dir: join(root, "src", "native", "icons"), up: "../..", native: true },
];

for (const target of TARGETS) {
  mkdirSync(target.dir, { recursive: true });
  for (const family of [...families].sort()) {
    const icons = await drawingsOf(family);
    if (icons.length === 0) continue;
    // Only the phone's icons move, when pressed; the web's move in a stylesheet.
    const dances = target.native ? await dancesOf(family) : new Set<string>();
    const imports = [`import { createDuotoneIcon } from "../icon.tsx";`];
    if (icons.some((icon) => icon.solid)) {
      imports.push(`import { createSolidIcon } from "../solid-icon.tsx";`);
    }
    const lines = [
      `/// Written by \`bun run entries\` from \`drawings/${family}.ts\`. Do not edit it by hand.`,
      "",
      `import * as drawings from "${target.up}/drawings/${family}.ts";`,
      ...(dances.size > 0 ? [`import * as dances from "../motion/${family}.ts";`] : []),
      ...imports,
      "",
      ...icons.map(({ name, solid }) =>
        entry(name, solid ? "createSolidIcon" : "createDuotoneIcon", dances.has(name)),
      ),
    ];
    writeFileSync(join(target.dir, `${family}.ts`), `${lines.join("\n")}\n`);
  }
}
