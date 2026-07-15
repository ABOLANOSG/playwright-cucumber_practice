import {IWorldOptions, setWorldConstructor, World } from "@cucumber/cucumber";
import {Browser, BrowserContext, Page} from "@playwright/test";

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    scenarioStore: Map<string, unknown>;
    networkStatuses: number[];
    networkRequest: any[];
    consoleErrors: string[];

    constructor(options: IWorldOptions) {
        super(options);

        this.scenarioStore = new Map<string, unknown> ();
        this.networkStatuses = [];
        this.consoleErrors = [];
        this.networkRequest = [];
    }
}

setWorldConstructor(CustomWorld);