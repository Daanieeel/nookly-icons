// Builds the publishable package into dist/: compiled files, type declarations and a manifest
// of its own. Run with `bun run build`, then publish from dist/.
import { cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { $ } from "bun";

const root = join(import.meta.dir, "..");
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
await $`tsc -p tsconfig.build.json`.cwd(root);

const source = await Bun.file(join(root, "package.json")).json();
// The source manifest is private and points at src/, so only dist/ can ever be published.
const manifest = {
  name: source.name,
  version: source.version,
  description: source.description,
  keywords: source.keywords,
  repository: source.repository,
  homepage: source.homepage,
  bugs: source.bugs,
  license: source.license,
  type: source.type,
  sideEffects: ["*.css"],
  exports: {
    ".": { types: "./index.d.ts", default: "./index.js" },
    "./icons/*": { types: "./icons/*.d.ts", default: "./icons/*.js" },
    // For React Native, with `react-native-svg`. Metro finds it with package exports on.
    "./native": { types: "./native/index.d.ts", default: "./native/index.js" },
    "./native/icons/*": { types: "./native/icons/*.d.ts", default: "./native/icons/*.js" },
    "./motion.css": "./motion.css",
  },
  peerDependencies: source.peerDependencies,
  peerDependenciesMeta: source.peerDependenciesMeta,
  publishConfig: { access: "public" },
};
await Bun.write(join(dist, "package.json"), `${JSON.stringify(manifest, null, 2)}\n`);

cpSync(join(root, "src", "motion.css"), join(dist, "motion.css"));
cpSync(join(root, "README.md"), join(dist, "README.md"));
// The licence lives once at the monorepo root.
cpSync(join(root, "..", "LICENSE"), join(dist, "LICENSE"));
