/// A stand-in for `react-native` in the tests, which run on Node. Only what the icons ask of it.

export const AccessibilityInfo = {
  isReduceMotionEnabled: () => Promise.resolve(false),
  addEventListener: (_event: string, _handler: (on: boolean) => void) => ({ remove() {} }),
};
