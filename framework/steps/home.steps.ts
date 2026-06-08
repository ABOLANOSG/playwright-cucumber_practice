import { Given, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given("I open the home page", async function (this: CustomWorld) {
    await this.page.goto("https://www.wallstreetprep.com/");
});

Then("The page should have a title", async function (this: CustomWorld) {
    await expect(this.page).toHaveTitle("Financial Modeling Courses and Investment Banking Training");
});

Then("The test fail if the title is incorrect", async function (this: CustomWorld) {
    await expect(this.page).toHaveTitle("Financial Modeling Courses Banking Training");
});