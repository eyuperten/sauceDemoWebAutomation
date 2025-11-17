import { $, $$ } from '@wdio/globals';

class CartPage {
    get cartItems() { return $$('.cart_item'); }
    get checkoutButton() { return $('#checkout'); }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();

