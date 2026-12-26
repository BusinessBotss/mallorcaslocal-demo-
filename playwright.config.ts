import type { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  testDir: "./e2e",
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: "http://localhost:3002",
    trace: "off",
    launchOptions: {
      executablePath: process.env.CI
        ? undefined
        : "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome",
    },
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
};

export default config;
