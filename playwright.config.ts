import { defineConfig } from "@playwright/test";

// Scaffold: configurado sin specs E2E todavía. Los flujos se agregan por feature.
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:3000" },
});
