import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { TestData } from "../../constants/TestData";

export class CheckoutPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    private deliveryAddress(): Locator {
        return this.page.locator('#address_delivery');
    }

    private orderReview(): Locator {
        return this.page.locator('#cart_info');
    }

    private commentBox(): Locator {
        return this.page.locator('textarea');
    }

    private placeOrderBtn(): Locator {
        return this.page.getByText('Place Order');
    }

    private deliveryName(): Locator {
        return this.page.locator('#address_delivery .address_firstname');
    }

    private address(): Locator {
        return this.page.locator('#address_delivery .address_address1', { hasText: TestData.ADDRESS});
    }

    private deliveryLocation(): Locator {
        return this.page.locator('#address_delivery .address_city');
    }

    private deliveryCountry(): Locator {
        return this.page.locator('#address_delivery .address_country_name');
    }

    private deliveryPhone(): Locator {
        return this.page.locator('#address_delivery .address_phone');
    }

    private billingName(): Locator {
        return this.page.locator('#address_invoice .address_firstname');
    }

    private billingAddress(): Locator {
        return this.page.locator('#address_invoice .address_address1', { hasText: TestData.ADDRESS});
    }

    private billingLocation(): Locator {
        return this.page.locator('#address_invoice .address_city');
    }

    private billingCountry(): Locator {
        return this.page.locator('#address_invoice .address_country_name');
    }

    private billingPhone(): Locator {
        return this.page.locator('#address_invoice .address_phone');
    }






    public getDeliveryAddress(): Locator {
        return this.deliveryAddress();
    }

    public getOrderReview(): Locator {
        return this.orderReview();
    }

    public getDeliveryName(): Locator {  
        return this.deliveryName();
    }

    public getAddress(): Locator {
        return this.address();
    }

    public getDeliveryLocation(): Locator {
        return this.deliveryLocation();
    }

    public getDeliveryCountry(): Locator {
        return this.deliveryCountry();
    }

    public getDeliveryPhone(): Locator {
        return this.deliveryPhone();
    }

    public getBillingName(): Locator {
        return this.billingName();
    }

    public getBillingAddress(): Locator {  
        return this.billingAddress();
    }

    public getBillingLocation(): Locator {
        return this.billingLocation();
    }

    public getBillingCountry(): Locator {
        return this.billingCountry();
    }

    public getBillingPhone(): Locator {  
        return this.billingPhone();
    }


    async fillCommentAndPlaceOrder() {
        await this.commentBox().fill(TestData.COMMENT);
        await this.placeOrderBtn().click();
    }
}