import {setWorldConstructor, World } from "@cucumber/cucumber";
import {Browser, BrowserContext, Page} from "@playwright/test";
import { MainPage } from "../pages/MainPage";
import { LoginPage } from "../pages/loginPages/LoginPage";

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;

    mainPage!: MainPage;
    loginPage!: LoginPage;
}

setWorldConstructor(CustomWorld);