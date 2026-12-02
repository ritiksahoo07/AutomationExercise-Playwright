import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { PaymentData } from "../../constants/TestData";

export class PaymentPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    private nameOnCard(): Locator {
        return this.page.locator('[data-qa="name-on-card"]');
    }

    private cardNumber(): Locator {
        return this.page.locator('[data-qa="card-number"]');
    }

    private cardCVC(): Locator {
        return this.page.locator('[data-qa="cvc"]');
    }

    private expiryMonth(): Locator {
        return this.page.locator('[data-qa="expiry-month"]');
    }

    private expiryYear(): Locator {
        return this.page.locator('[data-qa="expiry-year"]');
    }

    private confirmOrderBtn(): Locator {
        return this.page.getByText('Pay and Confirm Order');
    }

    private successMessage(): Locator {
        return this.page.locator('#success_message');
    }


    
    public getSuccessMessage(): Locator {
        return this.successMessage();
    }



    async submitPayment() {
        await this.nameOnCard().fill(PaymentData.NAME_ON_CARD);
        await this.cardNumber().fill(PaymentData.CARD_NUMBER);
        await this.cardCVC().fill(PaymentData.CVC);
        await this.expiryMonth().fill(PaymentData.EXPIRY_MONTH);
        await this.expiryYear().fill(PaymentData.EXPIRY_YEAR);
        await this.confirmOrderBtn().click();
    }
}