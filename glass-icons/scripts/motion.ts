/// Writes `src/motion.css`, and the same motions as numbers for the phone, in `src/native/motion/`.
/// Run it after changing a table in `motion/`.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { motionCss, motions } from "../motion/css.ts";
import { familySource, framesSource } from "../motion/native.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const file = join(root, "src", "motion.css");
await Bun.write(file, motionCss());

// The same moves, by the icon they are for. `motionCss` has just made every keyframes block.
const byName = new Map(motions());
const folder = join(root, "src", "native", "motion");
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });
const used = new Set<string>();
const drawings = join(root, "src", "drawings");
for (const family of readdirSync(drawings).filter((name) => name.endsWith(".ts"))) {
  const module = await import(join(drawings, family));
  const icons = Object.entries(module as Record<string, { name?: string }>)
    .filter(([name]) => name.endsWith("Icon"))
    .map(([name, drawing]): [string, ReturnType<typeof byName.get> & object] => [
      name,
      byName.get(drawing.name ?? "") ?? [],
    ]);
  const { source, used: here } = familySource(family.slice(0, -3), icons);
  if (!source) continue;
  writeFileSync(join(folder, family), source);
  for (const name of here) used.add(name);
}
writeFileSync(join(folder, "frames.ts"), framesSource(used));
await Bun.$`bun x oxfmt ${file} ${folder}`.quiet();
console.log("wrote src/motion.css and src/native/motion/");

// The phone's icons point at the tables that were just written.
await import("./entries.ts");
