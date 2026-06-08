import { Before, After } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { CustomWorld } from "../support/world";
import dotenv from "dotenv";

dotenv.config({quiet: true});

Before(async function (this: CustomWorld) {
    this.browser = await chromium.launch({headless:true});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
});
