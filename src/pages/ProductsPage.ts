import { $, $$ } from '@wdio/globals';

class ProductsPage {
    get productTitle() { return $('.title'); }
    get inventoryItems() { return $$('.inventory_item'); }

    async getAllProductNames() {
        const productElements = await $$('.inventory_item_name');
        const productNames: string[] = [];
        for (const element of productElements) {
            productNames.push(await element.getText());
        }
        return productNames;
    }
}

export default new ProductsPage();

