/// Writes `src/motion.css`. Run it after changing a table in `motion/`.

import { fileURLToPath } from "node:url";
import { motionCss } from "../motion/css.ts";

const file = fileURLToPath(new URL("../src/motion.css", import.meta.url));
await Bun.write(file, motionCss());
await Bun.$`bun x oxfmt ${file}`.quiet();
console.log("wrote src/motion.css");
