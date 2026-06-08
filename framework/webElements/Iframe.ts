import {FrameLocator, Locator, Page} from "@playwright/test";
import {BaseElement} from "./BaseElement";

export class Iframe extends BaseElement {
    private frameLocator: FrameLocator;

    constructor(page: Page, selector: string, name: string) {
        const iFrameLocator: Locator = page.locator(selector);
        super(iFrameLocator, name, "Iframe");
        this.frameLocator = page.frameLocator(selector);
    }

    public getLocator(selector:string): Locator {
        return this.frameLocator.locator(selector);
    }

    public async clickInside(selector: string) {
        await this.getLocator(selector).scrollIntoViewIfNeeded();
        await this.getLocator(selector).click();
    }

    public async getTextInside(selector: string): Promise<string | null> {
        return await this.getLocator(selector).textContent();
    }

    public async isElementVisible(selector: string): Promise<boolean> {
        return await this.getLocator(selector).isVisible();
    }

    public async selectDateInCalendar(selector: string, date: string) {
        const dateByNumber = this.getLocator(selector).filter({hasText: date});
        await dateByNumber.click();
    }
}