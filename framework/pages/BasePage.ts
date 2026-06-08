import {expect, Page} from "@playwright/test";

export default class BasePage {
  pageTitle = "Financial Modeling Courses and Investment Banking Training";

  constructor(public readonly page: Page) {}

  public async getPageTitle(): Promise<string> {
    return this.page.title();
  } 

  public async verifyPageTitle(pageTitle?: string): Promise<void> {
      await this.page.waitForLoadState('domcontentloaded')
      await expect(this.page).toHaveTitle(pageTitle ?? this.pageTitle);
  }

  public async getPageUrl(): Promise<string> {
    return await this.page.evaluate(() => document.location.href);
  }

  async navigateToUrl(url: string) {
    await this.page.goto(url);
  }

  public async waitForNewWindow(action: () => Promise<void>): Promise<Page> {
    let newPage;
    await Promise.all([
      this.page.context().waitForEvent('page').then(pageObj => {newPage = pageObj;}),
      action(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  public async switchToMainWindow(): Promise<Page> {
    const mainWindow = this.page.context().pages()[0];
    await mainWindow.bringToFront();
    return mainWindow;
  }

  public async closeWindow() {
    await this.page.close();
  }
}