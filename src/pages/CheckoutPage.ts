import { $ } from '@wdio/globals';

class CheckoutPage {
    get firstName() { return $('#first-name'); }
    get lastName() { return $('#last-name'); }
    get postalCode() { return $('#postal-code'); }
    get continueBtn() { return $('#continue'); }
    get finishBtn() { return $('#finish'); }

    async fillInfo(first: string, last: string, postal: string) {
        await this.firstName.setValue(first);
        await this.lastName.setValue(last);
        await this.postalCode.setValue(postal);
        await this.continueBtn.click();
        await this.finishBtn.click();
    }
}

export default new CheckoutPage();

