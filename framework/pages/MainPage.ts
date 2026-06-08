import BasePage from "./BasePage";
import { Button } from "../webElements/Button";

export class MainPage extends BasePage {
    pageTitle = "Financial Modeling Courses and Investment Banking Training";

    private btnLogin = new Button(this.page.getByRole("link", {name: "Login", exact: true}), "Button to Login in Main page");
    private btnCloseCookieBanner = new Button(this.page.getByRole("button", {name: "Close"}), "Close cookie");

    public async clickLogin() {
        await this.btnLogin.clickElement();
    }

    public async closeCookieBanner() {
        if (await this.btnCloseCookieBanner.isVisible()) {
            await this.btnCloseCookieBanner.clickElement();
        }
    }
}