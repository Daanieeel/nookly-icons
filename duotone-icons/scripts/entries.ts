// Writes the files that turn every drawing into a component, once for the web (`src/icons/`)
// and once for the phone (`src/native/icons/`). A drawing is written in `src/drawings/` and
// nowhere else, so an icon added there only needs `bun run entries` to reach both. A test fails
// if the files are out of date.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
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

const families = readdirSync(drawings)
  .filter((file) => file.endsWith(".ts"))
  .map((file) => file.slice(0, -3));

/// One line per icon, wrapped the way the formatter wraps it, so the files stay as it leaves them.
const entry = (name: string, create: string) => {
  const line = `export const ${name} = /* @__PURE__ */ ${create}(drawings.${name});`;
  return line.length <= 100
    ? line
    : `export const ${name} = /* @__PURE__ */ ${create}(\n  drawings.${name},\n);`;
};

const TARGETS = [
  { dir: join(root, "src", "icons"), up: ".." },
  { dir: join(root, "src", "native", "icons"), up: "../.." },
];

for (const target of TARGETS) {
  mkdirSync(target.dir, { recursive: true });
  for (const family of [...families].sort()) {
    const icons = await drawingsOf(family);
    if (icons.length === 0) continue;
    const imports = [`import { createDuotoneIcon } from "../icon.tsx";`];
    if (icons.some((icon) => icon.solid)) {
      imports.push(`import { createSolidIcon } from "../solid-icon.tsx";`);
    }
    const lines = [
      `/// Written by \`bun run entries\` from \`drawings/${family}.ts\`. Do not edit it by hand.`,
      "",
      `import * as drawings from "${target.up}/drawings/${family}.ts";`,
      ...imports,
      "",
      ...icons.map(({ name, solid }) =>
        entry(name, solid ? "createSolidIcon" : "createDuotoneIcon"),
      ),
    ];
    writeFileSync(join(target.dir, `${family}.ts`), `${lines.join("\n")}\n`);
  }
}
