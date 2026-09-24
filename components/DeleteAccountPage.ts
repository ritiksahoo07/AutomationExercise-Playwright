import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class DeleteAccountPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    
    private continueBtn(): Locator {
        return this.page.getByText('Continue');
    }

    private accountDeletedHeading(): Locator {
        return this.page.getByText('Account Deleted!');
    }

    public getAccountDeletedHeading(): Locator {
        return this.accountDeletedHeading();
    }


    async clickContinueBtn() {
        await this.continueBtn().click();
    }
}