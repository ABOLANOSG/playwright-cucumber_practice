import { Given, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given("I open the home page", async function (this: CustomWorld) {
    await this.page.goto(process.env.BASE_URL || "");
});

Then("The page should have a title", async function (this: CustomWorld) {
    await expect(this.page).toHaveTitle(/./);
})