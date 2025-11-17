import LoginPage from "../pages/LoginPage";
import ProductsPage from "../pages/ProductsPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import { $ } from '@wdio/globals';

describe('Checkout Flow', () => {
    it('should complete checkout', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        const firstProduct = await $('.inventory_item button');
        await firstProduct.click();

        await $('#shopping_cart_container').click();
        await CartPage.proceedToCheckout();

        await CheckoutPage.fillInfo('John', 'Doe', '34000');
    });
});

