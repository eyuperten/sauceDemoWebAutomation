import { browser } from '@wdio/globals';

export default class BasePage {
    async open(path: string) {
        return await browser.url(path);
    }
}

