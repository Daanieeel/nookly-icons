/// Written by `bun run motion` from `motion/`, for `drawings/world.ts`. Do not edit it by hand.

import type { Dance } from "../dance.ts";

export const AppleIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "sway", time: 0.85 }] },
  back: { at: [12, 6.4], acts: [{ frames: "buzz", time: 0.55 }] },
};

export const BackpackIcon: Dance = {
  bag: { at: [12, 22.4], acts: [{ frames: "hop", time: 0.6 }] },
  loop: { at: [12, 6], acts: [{ frames: "jelly", time: 0.6, delay: 0.1 }] },
};

export const BeerIcon: Dance = {
  front: { at: [10, 22.4], acts: [{ frames: "pour", time: 0.75 }] },
  mark: { at: [10, 22.4], acts: [{ frames: "pour", time: 0.75 }] },
  back: { at: [10.4, 8], acts: [{ frames: "hop", time: 0.6, delay: 0.1 }] },
};

export const BreadIcon: Dance = {
  front: { at: [12, 21], acts: [{ frames: "puff", time: 0.65 }] },
  mark: { at: [12, 21], acts: [{ frames: "puff", time: 0.65 }] },
};

export const BriefcaseIcon: Dance = {
  front: { at: [12, 3.4], acts: [{ frames: "carry", time: 0.75 }] },
  mark: { at: [12, 3.4], acts: [{ frames: "carry", time: 0.75 }] },
};

export const BuildingIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "thud", time: 0.55 }] },
};

export const CakeIcon: Dance = {
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  flame: { at: [12, 5.4], acts: [{ frames: "candle", time: 0.6, loop: true }] },
};

export const ChefHatIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "puff", time: 0.65 }] },
  mark: { at: [12, 22], acts: [{ frames: "puff", time: 0.65 }] },
};

export const CoffeeIcon: Dance = {
  front: { at: [10, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [10, 5.8], acts: [{ frames: "steam", time: 1.1, loop: true, ease: "ease-out" }] },
};

export const DrumstickIcon: Dance = {
  front: { at: [3.8, 20.2], acts: [{ frames: "shake", time: 0.6 }] },
  back: { at: [3.8, 20.2], acts: [{ frames: "shake", time: 0.6 }] },
};

export const FishIcon: Dance = {
  tail: { at: [8, 12], acts: [{ frames: "wag", time: 0.65 }] },
  body: { at: [14, 12], acts: [{ frames: "swim", time: 0.65 }] },
  mark: { at: [14, 12], acts: [{ frames: "swim", time: 0.65 }] },
};

export const FlameIcon: Dance = {
  front: { at: [12, 22.6], acts: [{ frames: "flicker", time: 0.6, loop: true }] },
  mark: { at: [12, 20.2], acts: [{ frames: "flicker", time: 0.6, delay: 0.2, loop: true }] },
};

export const FlowerIcon: Dance = {
  front: { at: [12, 9.6], acts: [{ frames: "turn-72", time: 0.65 }] },
  back: { at: [12, 22], acts: [{ frames: "sway", time: 0.85 }] },
};

export const FootballIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 12], acts: [{ frames: "spin", time: 0.55 }] },
};

export const FriedEggIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  over: { at: [12, 12.4], acts: [{ frames: "yolk", time: 0.65 }] },
};

export const HomeIcon: Dance = {
  front: { at: [12, 22], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [9.2, 18], acts: [{ frames: "door", time: 0.75 }] },
};

export const LeafIcon: Dance = {
  front: { at: [3.2, 21], acts: [{ frames: "sway", time: 0.85 }] },
  mark: { at: [3.2, 21], acts: [{ frames: "sway", time: 0.85 }] },
};

export const MapPinIcon: Dance = {
  front: { at: [12, 23], acts: [{ frames: "pin-drop", time: 0.7 }] },
};

export const MoonIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "sway", time: 0.85 }] },
};

export const PawIcon: Dance = {
  pad: { at: [12, 22], acts: [{ frames: "thud", time: 0.55 }] },
  "toe-1": { at: [4.2, 10.4], acts: [{ frames: "pop", time: 0.5, delay: 0.12 }] },
  "toe-2": { at: [8.8, 5], acts: [{ frames: "pop", time: 0.5, delay: 0.2 }] },
  "toe-3": { at: [15.2, 5], acts: [{ frames: "pop", time: 0.5, delay: 0.28 }] },
  "toe-4": { at: [19.8, 10.4], acts: [{ frames: "pop", time: 0.5, delay: 0.36 }] },
};

export const PepperIcon: Dance = {
  front: { at: [8, 18], acts: [{ frames: "sway", time: 0.85 }] },
  back: { at: [13.6, 7.6], acts: [{ frames: "buzz", time: 0.55 }] },
};

export const PigIcon: Dance = {
  back: { at: [12, 8], acts: [{ frames: "ears", time: 0.6 }] },
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  snout: { at: [12, 15.9], acts: [{ frames: "boing", time: 0.5, delay: 0.12 }] },
  over: { at: [12, 15.9], acts: [{ frames: "boing", time: 0.5, delay: 0.12 }] },
  eyes: { at: [12, 9.8], acts: [{ frames: "pop", time: 0.5, delay: 0.2 }] },
};

export const PlaneIcon: Dance = {
  front: { at: [12, 12], acts: [{ frames: "take-off", time: 0.8 }] },
};

export const PlantIcon: Dance = {
  "leaf-left": { at: [11, 12.2], acts: [{ frames: "unfurl", time: 0.6 }] },
  "leaf-right": { at: [13, 12.2], acts: [{ frames: "unfurl", time: 0.6, delay: 0.1 }] },
  back: { at: [12, 22.6], acts: [{ frames: "jelly", time: 0.6 }] },
};

export const RocketIcon: Dance = {
  front: { at: [12, 18], acts: [{ frames: "lift-off", time: 0.8 }] },
  fins: { at: [12, 18], acts: [{ frames: "lift-off", time: 0.8 }] },
  flame: { at: [12, 17], acts: [{ frames: "thrust", time: 0.6, loop: true }] },
};

export const SaladIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [12, 13], acts: [{ frames: "hop", time: 0.6, delay: 0.08 }] },
};

export const SeedlingIcon: Dance = {
  front: { at: [12, 20], acts: [{ frames: "unfurl", time: 0.6 }] },
  back: { at: [12, 22.6], acts: [{ frames: "thud", time: 0.55 }] },
};

export const SoupIcon: Dance = {
  front: { at: [12, 22.4], acts: [{ frames: "jelly", time: 0.6 }] },
  back: { at: [11.5, 6.6], acts: [{ frames: "steam", time: 1.1, loop: true, ease: "ease-out" }] },
};

export const SteakIcon: Dance = {
  front: { at: [12, 10.4], acts: [{ frames: "flip", time: 0.75 }] },
  back: { at: [12, 21.4], acts: [{ frames: "thud", time: 0.55, delay: 0.4 }] },
};

export const SunIcon: Dance = {
  rays: { acts: [{ frames: "whirl", time: 0.75 }] },
  disc: { acts: [{ frames: "swell", time: 0.55, delay: 0.08 }] },
};

export const WorldIcon: Dance = {
  front: { at: [12, 22.2], acts: [{ frames: "jelly", time: 0.6 }] },
  mark: { at: [12, 12], acts: [{ frames: "globe", time: 0.8 }] },
};
