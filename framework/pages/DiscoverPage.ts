import { expect, Page } from "@playwright/test";
import { DiscoverSection } from "../utils/constants";

export class DiscoverPage {
    constructor(private page: Page) {}

    async open() {
        await this.page.goto(process.env.BASE_URL || "https://www.paradoxinteractive.com/our-games/discover");
    }

    async reload() {
        await this.page.reload();
    }

    async expectSection(section: DiscoverSection) {
        const discoverSection = this.page.getByRole("heading", {name: section, exact: true});
        await expect(discoverSection).toBeVisible();
    }

    async navigateTo(link: string) {
        await this.page.getByRole("link", {name: link, exact: true}).first().click();
    }

    async expectUrlContains(path: string) {
        await expect(this.page).toHaveURL(new RegExp(path));
    }

    async expectTextVisible(text: string) {
        await expect(this.page.getByText(text, {exact: false}).first()).toBeVisible();
    }
}
