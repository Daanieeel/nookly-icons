import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // The native renderer is tested on Node, where `react-native-svg` can't run: a stand-in
    // turns its elements into a tree the tests can read.
    alias: {
      "react-native-svg": fileURLToPath(new URL("./test/react-native-svg.tsx", import.meta.url)),
      "react-native": fileURLToPath(new URL("./test/react-native.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.tsx"],
    restoreMocks: true,
    // The motion tests read the stylesheet as text.
    css: { include: [/motion\.css/] },
    // Drawing the whole set takes seconds on a slow build machine.
    testTimeout: process.env.CI ? 20_000 : 5_000,
  },
});
