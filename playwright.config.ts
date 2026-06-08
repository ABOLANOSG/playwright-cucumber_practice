import {defineConfig, devices} from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.resolve(__dirname, ".env")});

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI === "true" ? 1 : 3,

  reporter: [
    ["line"],
    ["allure-playwright", {resultsDir: "allure-results"}],
  ],

  use: {
    baseURL: "https://www.wallstreetprep.com/",
    testIdAttribute: "id",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: {width: 1280, height: 720},
      },
    },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        viewport: {width: 1280, height: 720},
      },
    },
  ],
});