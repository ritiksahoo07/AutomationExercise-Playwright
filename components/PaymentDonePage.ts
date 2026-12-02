import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { FilePath } from "../../constants/FilePaths";

export class PaymentDonePage extends BasePage {

    constructor(page: Page){
        super(page);
    }


    private successMessage(): Locator {
        return this.page.getByText('Order Placed!');
    }

    private downloadInvoice(): Locator {
        return this.page.getByText('Download Invoice');
    }

    private continueBtn(): Locator {
        return this.page.locator('[data-qa="continue-button"]');
    }



    public getSuccessMessage(): Locator {
        return this.successMessage();
    }



    async clickDownloadInvoice() {
        const [download] = await Promise.all([
            this.page.waitForEvent('download'),
            this.downloadInvoice().click()
        ])
        await download.saveAs(FilePath.INVOICE_PATH);
    }

    async clickContinueBtn() {
        return this.continueBtn().click();
    }


  
}