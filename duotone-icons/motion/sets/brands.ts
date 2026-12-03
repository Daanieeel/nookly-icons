/// The motions of `src/icons/brands.ts`.

import type { Table } from "../kit.ts";
import { boing, cascade, jelly, swell, thud } from "../shared.ts";

export const brands: Table = {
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
};
