/// A stand-in for `react-native-svg` in the tests, which run on Node: every element becomes a
/// host element named after it, with the props it was given, so a test can read the tree that
/// would reach the native side. `FeMorphology` is not here on purpose: the real library has no
/// native view for it, so an icon that asked for it would fail to render.

import { type ComponentType, type ReactNode, createElement } from "react";

const element =
  (name: string): ComponentType<Record<string, unknown> & { children?: ReactNode }> =>
  ({ children, ...props }) =>
    createElement(name, props, children);

export const Svg = element("Svg");
export const Defs = element("Defs");
export const G = element("G");
export const Rect = element("Rect");
export const Circle = element("Circle");
export const Path = element("Path");
export const LinearGradient = element("LinearGradient");
export const Stop = element("Stop");
export const Mask = element("Mask");
export const Filter = element("Filter");
export const FeGaussianBlur = element("FeGaussianBlur");
export const FeOffset = element("FeOffset");
export const FeFlood = element("FeFlood");
export const FeComposite = element("FeComposite");
export const FeColorMatrix = element("FeColorMatrix");
export const FeMerge = element("FeMerge");
export const FeMergeNode = element("FeMergeNode");
export const FeBlend = element("FeBlend");

export default Svg;
