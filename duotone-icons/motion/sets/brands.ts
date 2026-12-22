/// The motions of `src/icons/brands.ts`.

import type { Table } from "../kit.ts";
import {
  blink,
  boing,
  cascade,
  jelly,
  lunge,
  shake,
  swell,
  thud,
  whirl,
} from "../shared.ts";

export const brands: Table = {
  // --- issue-2 icons ---
  github: [jelly("mark", { at: [12, 22] })],
  slack: cascade(
    boing,
    [
      ["bit-1", [7, 7]],
      ["bit-2", [17, 7]],
      ["bit-3", [17, 17]],
      ["bit-4", [7, 17]],
    ],
    { step: 0.07 },
  ),
  discord: [jelly("head", { at: [12, 20] }), blink("eyes")],
  telegram: [lunge.ne("plane")],
  // --- end issue-2 icons ---
  // The four panes bounce one after the other, round the window.
  windows: cascade(
    boing,
    [
      ["pane-1", [6.65, 6.65]],
      ["pane-2", [17.35, 6.65]],
      ["pane-4", [17.35, 17.35]],
      ["pane-3", [6.65, 17.35]],
    ],
    { step: 0.07 },
  ),
  // The penguin squashes on his feet, and his feet take the weight.
  linux: [
    jelly(["body", "belly", "beak", "eyes"], { at: [12, 21] }),
    thud(["foot-l", "foot-r"], { at: [12, 22] }),
  ],
  "apple-logo": [jelly("body", { at: [12, 22] }), swell("leaf", { at: [12.4, 5.2] })],
  "node-js": [jelly("mark", { at: [12, 22] })],
  "bun": [jelly("mark", { at: [12, 22] })],
  python: [jelly("blue", { at: [12, 22] }), jelly("yellow", { at: [12, 22], delay: 0.08 })],
  "typescript": [jelly("mark", { at: [12, 22] })],
  "javascript": [jelly("mark", { at: [12, 22] })],
  "opentelemetry": [jelly("mark", { at: [12, 22] })],
  "go": [jelly("mark", { at: [12, 22] })],
  "rust": [jelly("mark", { at: [12, 22] })],
  "dot-net": [jelly("mark", { at: [12, 22] })],
  "deno": [jelly("mark", { at: [12, 22] })],
  "docker": [jelly("mark", { at: [12, 22] })],
  "kubernetes": [jelly("mark", { at: [12, 22] })],
  java: [jelly("cup", { at: [12, 22] }), jelly("steam", { at: [12, 9], delay: 0.08 })],
  // --- file types and languages ---
  c: [jelly("mark", { at: [12, 22] })],
  cplusplus: [jelly("mark", { at: [12, 22] })],
  swift: [lunge.ne("mark")],
  kotlin: [jelly("mark", { at: [12, 22] })],
  ruby: [swell("mark", { at: [12, 12] })],
  php: [boing("mark", { at: [12, 12] })],
  git: [shake("mark", { at: [12, 12] })],
  react: [whirl("mark", { at: [12, 12] })],
  npm: [jelly("mark", { at: [12, 20] })],
  csharp: [jelly("c", { at: [8, 12] }), jelly("hash", { at: [19, 12], delay: 0.08 })],
};
