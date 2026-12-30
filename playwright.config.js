import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://localhost:8081" },
  webServer: {
    command: "npm start -- --port=8081",
    url: "http://localhost:8081",
  },
});
