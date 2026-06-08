import { Before, After } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { CustomWorld } from "../../framework/support/world";
import dotenv from "dotenv";
import { MainPage } from "../../framework/pages/MainPage";
import { LoginPage } from "../../framework/pages/loginPages/LoginPage";

dotenv.config();

Before(async function (this: CustomWorld) {
    this.browser = await chromium.launch({headless:true});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    this.mainPage = new MainPage(this.page);
    this.loginPage = new LoginPage(this.page);
});

After(async function (this: CustomWorld) {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
});
