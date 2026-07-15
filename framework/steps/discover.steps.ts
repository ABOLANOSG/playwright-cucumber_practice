import { DataTable, Given, Then, When, world} from "@cucumber/cucumber";
import { chromium, expect } from "@playwright/test";
import { DiscoverPage } from "../pages/DiscoverPage";
import { DiscoverSection } from "../utils/constants";
import { CustomWorld } from "../support/world";

const discoverPage = (world: CustomWorld) => new DiscoverPage(world.page);

Given("I am on the Paradox Discover page", async function (this: CustomWorld) {
    await discoverPage(this).open();
});

Then("I should see the following discover sections:", async function (this: CustomWorld, table: DataTable) {
    const sections = table.hashes().map(row => row.section as DiscoverSection);
    for (const section of sections) await discoverPage(this).expectSection(section);
});

Then("the {discoverSection} discover section should be visible", async function (this: CustomWorld, section: DiscoverSection) {
    await discoverPage(this).expectSection(section);
});

Then("I should see these sections: {sectionList}", async function (this: CustomWorld, sections: DiscoverSection[]) {
    for (const section of sections) await discoverPage(this).expectSection(section);
});

When("I navigate to the {string} area", async function (this: CustomWorld, link: string) {
    await discoverPage(this).navigateTo(link);
});

Then("the browser URL should contain {string}", async function (this: CustomWorld, path: string) {
    await discoverPage(this).expectUrlContains(path);
});

When("I remember the game {string}", async function (this: CustomWorld, game: string) {
    this.scenarioStore.set("game", game);
});

Then("the remembered game should be visible", async function (this: CustomWorld) {
    const game = this.scenarioStore.get("game") as string;
    await discoverPage(this).expectTextVisible(game);
});

When("I add a practice cookie", async function (this: CustomWorld) {
    await this.context.addCookies([{
        name: "practice_cookie",
        value: "true",
        domain: "www.paradoxinteractive.com",
        path: "/",
    }]);
});

Then("the practice cookie should exist", async function(this: CustomWorld) {
    const cookies = await this.context.cookies();
    expect(cookies.some(cookie => cookie.name === "practice_cookie")).toBeTruthy();
});

Then("two independent contexts should not share cookies", async function () {
    const browser = await chromium.launch();
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    try {
        await contextA.addCookies([{
            name: "isolated",
            value: "yes",
            domain: "www.paradoxinteractive.com",
            path: "/",
        }]);

        const cookiesB = await contextB.cookies("https://www.paradoxinteractive.com");
        expect(cookiesB.some(cookie => cookie.name === "isolated")).toBeFalsy();

    } finally {
        await contextA.close();
        await contextB.close();
        await browser.close();
    }
});

Given("images are blocked", async function (this: CustomWorld) {
    await this.page.route("**/*", route => {
        if(route.request().resourceType() === "image") return route.abort();
        return route.continue();
    });
});

When("I reload the discover page", async function (this: CustomWorld) {
    await discoverPage(this).reload();
});

Then("the page should still show Featured Games", async function (this: CustomWorld) {
    await discoverPage(this).expectSection("Featured Games");
});

Then("important page responses should be successful", async function (this: CustomWorld) {
    const badStatuses = this.networkStatuses.filter(status => status >= 400);
    const requests = this.networkRequest[1];
    console.log(requests);
    expect(badStatuses).toEqual([]);
});

Then("the page should load in less than {int} milliseconds", async function (this: CustomWorld, maxTime: number) {
    const start = Date.now();
    await discoverPage(this).open();
    await this.page.waitForLoadState("load");
    expect(Date.now() - start).toBeLessThan(maxTime);
});