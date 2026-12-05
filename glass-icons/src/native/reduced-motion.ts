/// Whether the person asked their phone for less motion. A press motion is left out then, as the
/// stylesheet leaves out its hover motion under `prefers-reduced-motion`.
///
/// Read once, on the first press, and kept up to date by one listener: not one per icon.

import { AccessibilityInfo } from "react-native";

let reduced = false;
let watching = false;

export function prefersLessMotion(): boolean {
  if (!watching) {
    watching = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((on) => {
      reduced = on;
    });
    AccessibilityInfo.addEventListener("reduceMotionChanged", (on) => {
      reduced = on;
    });
  }
  return reduced;
}
