import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "jsdom",

    globals: true,

    setupFiles: ["./src/test/setup.js"],

    css: true,

    clearMocks: true,

    restoreMocks: true,

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["src/**/*.{js,jsx}"],
      exclude: [
        "src/main.jsx",
        "src/test/**",
        "**/*.test.{js,jsx}",
      ],
    },
  },
});