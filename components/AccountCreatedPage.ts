import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class AccountCreatedPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private continueBtn(): Locator {
        return this.page.locator('[data-qa="continue-button"]');
    }

    private accountCreatedHeading(): Locator {
        return this.page.getByText("Account Created!");
    }


    public getAccountCreatedHeading(): Locator {
        return this.accountCreatedHeading();
    }


    async clickContinueBtn() {
        await this.continueBtn().click();
    }
}