import BasePage from "../BasePage";
import { Label } from "../../webElements/Label";
import { Button } from "../../webElements/Button";
import { Textbox } from "../../webElements/Textbox";

export class LoginPage extends BasePage {
    pageTitle = "Member Login | Wall Street Prep";

    private txbUsername = new Textbox(this.page.getByRole("textbox", {name: "Username or Email Address"}), "Username");
    private txbPassword = new Textbox(this.page.getByRole("textbox", {name: "Password"}), "Password");
    private txbVerificationCode = new Textbox(this.page.locator("//input[@id='authcode']"), "Verification Code");
    private btnLogin = new Button(this.page.getByRole("button", {name: "Log in"}), "Log in");
    private btnLinkedInLogin = new Button(this.page.getByRole("link", {name: "<b>LinkedIn</b>"}), "Login with LinkedIn button");
    private btnReturnToWSPPage = new Button(this.page.getByRole("link", {name:"Back to Wall Street Prep"}), "Button to return to WSP Marketing home page");
    private lblErroMessage = new Label(this.page.locator("//p[@class='wsp-alert']"), "Label with message shown when user is suspended from a license");
    private lblIncorrectCredentials = new Label(this.page.getByText("Login Failed. Enter valid email and password."), "Incorrect credentials validation message");
    
    async login(userName= process.env.EMAIL, password = process.env.PASSWORD, unsuccessful = false) {
        await this.txbUsername.fill(userName as string);
        await this.txbPassword.fill(password as string);
        await this.btnLogin.clickElement();
        if (unsuccessful) {
            await this.lblIncorrectCredentials.expectElementToBeVisible();
        }
    }

}