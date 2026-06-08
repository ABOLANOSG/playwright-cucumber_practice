import { Locator, Page, expect } from "@playwright/test";

export class BaseElement {
    public locator: Locator;
    public name: string;
    public type: string;

    constructor(locator: Locator, name: string, type: string = "Base Element") {
        this.locator = locator;
        this.name = name;
        this.type = type;
    }

    //Actions
    public async clickElement(mouseButton: "left" | "right" | "middle" = "left", delay?: number) {
        await this.locator.click({button: mouseButton, delay: delay});
    }

    public async forceClickElement() {
        await this.locator.click({force: true});
    }

    public async rightClickElement() {
        await this.clickElement("right");
    }

    public async hoverOver() {
        await this.locator.hover();
    }

    public async forceHoverOver() {
        await this.locator.hover({force: true});
    }

    public async focus() {
        await this.locator.focus();
    }

    public async scrollIntoView() {
        await this.locator.scrollIntoViewIfNeeded();
    }

    public async uploadFile(page: Page, filePath: string) {
        const fileChooserPromise = page.waitForEvent("filechooser");
        await this.locator.click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filePath);
    }

    public async dispatchEvent(event: 'click') {
        await this.locator.dispatchEvent(event);
    }

    //Helpers
    public async getLocatorFromString(page: Page, locator: string): Promise<Locator> {
        return page.locator(locator);
    }

    public async getTextContent() {
        return this.locator.textContent();
    }

    public async getAttribute(attributeName: 'value') {
        return this.locator.getAttribute(attributeName);
    }

    public async waitFor(state: 'attached' | 'detached' | 'visible' | 'hidden', setTimeout?: number) {
        await this.locator.waitFor({state: state, timeout: setTimeout});
    }

    //Assertions
    public async expectElementToBeVisible() {
    await expect(this.locator, `[${this.type}] '${this.name}' is visible`).toBeVisible();
    }

    public async expectElementToBeEnabled() {
        await expect(this.locator, `[${this.type}] '${this.name}' is enabled`).toBeEnabled();
    }

    public async expectElementToBeDisabled() {
        await expect(this.locator, `[${this.type}] '${this.name}' is enabled`).toBeDisabled();
    }

    public async expectElementToBeHidden() {
        await expect(this.locator, `[${this.type}] '${this.name}' is hidden`).toBeHidden();
    }

    public async expectElementToContainText(text: string) {
        await expect(this.locator, `[${this.type}] '${this.name}' contains ${text}`).toContainText(text);
    }

    public async expectElementToHaveValue(value: string) {
        await expect(this.locator, `[${this.type}] '${this.name}' to have ${value}`).toHaveValue(value);
    }

    public async expectElementToBeChecked() {
        await expect(this.locator, `[${this.type}] '${this.name}' is checked`).toBeChecked();
    }

    public async expectElementToBeUnchecked() {
        await expect(this.locator, `[${this.type}] '${this.name}' is unchecked`).not.toBeChecked();
    }

    public async expectElementHasClass(elementClass: string) {
        await expect(this.locator, `[${this.type}] '${this.name}' to have class ${elementClass}`).toHaveClass(elementClass);
    }

    public async isVisible() {
        return this.locator.isVisible();
    }
}

export async function pressKey(page: Page, key: string, duration: number = 0) {
  await page.keyboard.down(key);
  await page.waitForTimeout(duration);
  await page.keyboard.up(key);
}