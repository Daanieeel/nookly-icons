// Writes the files that turn every drawing into a component, once for the web (`src/icons/`)
// and once for the phone (`src/native/icons/`). A drawing is written in `src/drawings/` and
// nowhere else, so an icon added there only needs `bun run entries` to reach both. A test fails
// if the files are out of date.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(import.meta.url), "..", "..");
const drawings = join(root, "src", "drawings");

/// The drawings of a family file, by the name their icon has.
async function drawingsOf(family: string): Promise<string[]> {
  const module = await import(join(drawings, `${family}.ts`));
  return Object.keys(module).filter((name) => name.endsWith("Icon"));
}

/// `shapes.ts` and `symbol.ts` hold what drawings are built from, not drawings.
const families = readdirSync(drawings)
  .filter((file) => file.endsWith(".ts"))
  .map((file) => file.slice(0, -3))
  .filter((family) => !["shapes", "symbol"].includes(family));

/// One line per icon, wrapped the way the formatter wraps it, so the files stay as it leaves them.
const entry = (name: string, create: string) => {
  const line = `export const ${name} = /* @__PURE__ */ ${create}(drawings.${name});`;
  return line.length <= 100
    ? line
    : `export const ${name} = /* @__PURE__ */ ${create}(\n  drawings.${name},\n);`;
};

const TARGETS = [
  { dir: join(root, "src", "icons"), up: "..", create: "../glass-icon.tsx" },
  { dir: join(root, "src", "native", "icons"), up: "../..", create: "../glass-icon.tsx" },
];

for (const target of TARGETS) {
  mkdirSync(target.dir, { recursive: true });
  for (const family of [...families].sort()) {
    const names = await drawingsOf(family);
    if (names.length === 0) continue;
    const lines = [
      `/// Written by \`bun run entries\` from \`drawings/${family}.ts\`. Do not edit it by hand.`,
      "",
      `import * as drawings from "${target.up}/drawings/${family}.ts";`,
      `import { createGlassIcon } from "${target.create}";`,
      "",
      ...names.map((name) => entry(name, "createGlassIcon")),
    ];
    writeFileSync(join(target.dir, `${family}.ts`), `${lines.join("\n")}\n`);
  }
}
