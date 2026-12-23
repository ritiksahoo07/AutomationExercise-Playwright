import { Locator, Page } from "@playwright/test";

export class AdHandler {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private adCloseBtn(): Locator {
        return this.page.locator('[title="Advertisement"]')
            .nth(1).contentFrame().locator('#dismiss-button-element');
    }

    async closeAdIfPresent() {
        try{
            const closeBtn = this.adCloseBtn();
            await closeBtn.waitFor({ state: 'visible', timeout: 3000 });
            await closeBtn.click();
        }
        catch {
            console.log('Ad overlay did not appear within 3 seconds. Moving forward.');
        }
    }

}