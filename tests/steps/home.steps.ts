import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../../framework/support/world";

Given("I open the home page", async function (this: CustomWorld) {
    await this.mainPage.navigateToUrl("/");
});

When("I open the login page", async function (this: CustomWorld) {
    await this.mainPage.clickLogin()
});

Then("The page should have a title", async function (this: CustomWorld) {
    await expect(this.page).toHaveTitle("Financial Modeling Courses and Investment Banking Training");
});

//Then("")
