import BasePage from "./BasePage";
import { $ } from '@wdio/globals';

class LoginPage extends BasePage {

    get inputUsername() { return $('#user-name'); }
    get inputPassword() { return $('#password'); }
    get btnLogin() { return $('#login-button'); }
    get errorMessage() { return $('h3[data-test="error"]'); }

    async login(username: string, password: string) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnLogin.click();
    }

    async open() {
        return await super.open('https://www.saucedemo.com/');
    }
}

export default new LoginPage();

