import LoginPage from "../pages/LoginPage";
import ProductsPage from "../pages/ProductsPage";
import { expect } from '@wdio/globals';

describe('Product List', () => {
    it('should fetch product names', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        const products = await ProductsPage.getAllProductNames();
        console.log(products);

        expect(products.length).toBeGreaterThan(0);
    });
});

