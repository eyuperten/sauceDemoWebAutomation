import LoginPage from "../pages/LoginPage";
import ProductsPage from "../pages/ProductsPage";
import { expect } from '@wdio/globals';

describe('Login Tests', () => {
    it('should login successfully', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        await expect(ProductsPage.productTitle).toBeDisplayed();
    });

    it('should show error for invalid credentials', async () => {
        await LoginPage.open();
        await LoginPage.login('wrong', 'wrong');

        await expect(LoginPage.errorMessage).toBeDisplayed();
    });
});

