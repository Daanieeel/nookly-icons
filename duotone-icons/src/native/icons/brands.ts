/// Written by `bun run entries` from `drawings/brands.ts`. Do not edit it by hand.

import * as drawings from "../../drawings/brands.ts";
import * as dances from "../motion/brands.ts";
import { createDuotoneIcon } from "../icon.tsx";
import { createSolidIcon } from "../solid-icon.tsx";

export const AppleLogoIcon = /* @__PURE__ */ createDuotoneIcon(
  drawings.AppleLogoIcon,
  dances.AppleLogoIcon,
);
export const LinuxIcon = /* @__PURE__ */ createSolidIcon(drawings.LinuxIcon, dances.LinuxIcon);
export const WindowsIcon = /* @__PURE__ */ createDuotoneIcon(
  drawings.WindowsIcon,
  dances.WindowsIcon,
);
