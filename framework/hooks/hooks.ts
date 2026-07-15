import { Before, After, BeforeAll, AfterAll, Status } from "@cucumber/cucumber";
import { chromium, Browser, devices } from "@playwright/test";
import { CustomWorld } from "../support/world";
import dotenv from "dotenv";

dotenv.config();
let browser: Browser;
const isHeadless = process.env.CI ? true : false;

BeforeAll(async function () {
    browser = await chromium.launch({headless: isHeadless});
});

Before(async function (this: CustomWorld, scenario) {
    const isMobile = scenario.pickle.tags.some(tag => tag.name === "@mobile");
    this.context = await browser.newContext({
        ...(isMobile ? devices["iPhone 13"] : {}),
        locale: "en-US",
        timezoneId: "America/Mexico_City",
        userAgent: "qa-playwright-practice",
        recordHar: { path: `test-results/${scenario.pickle.name}.har`},
        recordVideo: {dir: "test-results/videos"},
    });

    await this.context.tracing.start({screenshots: true, snapshots: true});
    this.page = await this.context.newPage();

    this.page.on("console", msg => {
        if(msg.type() === "error") this.consoleErrors.push(msg.text());
    });

    this.page.on("response", response => {
        this.networkStatuses.push(response.status());
    });

    this.page.on("response", response => {
        this.networkRequest.push(response.request());
    })
    /*this.browser = await chromium.launch({headless:isHeadless});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();*/
});

After(async function (this: CustomWorld, scenario) {
    if (scenario.result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot({fullPage: true});
        await this.attach(screenshot, "image/png");
    }

    await this.context.tracing.stop({
        path: `test-results/${scenario.pickle.name}.zip`,
    });

    await this.page?.close();
    await this.context?.close();

    /*await this.page?.close();
    await this.context?.close();
    await this.browser?.close();*/
});

AfterAll(async function () {
    await browser.close();
})
