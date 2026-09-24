import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class CartPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private subscriptionHeading(): Locator {
        return this.page.locator('#footer').getByRole('heading', { name: 'Subscription', exact: true });
    }

    private emailAddressField(): Locator {
        return this.page.locator('#susbscribe_email');
    }

    private subscribeBtn(): Locator {
        return this.page.locator('#footer').getByRole('button');
    }

    private successMessage(): Locator {
        return this.page.getByText('You have been successfully subscribed!');
    }

    private cartProduct(productId: string): Locator {
        return this.page.locator(`#product-${productId}`);
    }

    private cartPrice(productId: string): Locator {
        return this.page.locator(`#product-${productId} .cart_price`);
    }

    private cartQuantity(productId: string): Locator {
        return this.page.locator(`#product-${productId} .cart_quantity`);
    }

    private cartTotal(productId: string): Locator {
        return this.page.locator(`#product-${productId} .cart_total`);
    }

    private proceedToCheckoutBtn(): Locator {
        return this.page.getByText('Proceed To Checkout');
    }

    private registerLoginBtn(): Locator {
        return this.page.getByText('Register / Login', { exact: true });
    }

    private removeProductBtn(productId: string): Locator {
        return this.page.locator(`#product-${productId} .cart_quantity_delete`)
    }

    private cartTable(): Locator {
        return this.page.locator('#cart_info_table');
    }



    public getSubscriptionHeading(): Locator {
        return this.subscriptionHeading();
    }

    public getSuccessMessage(): Locator {
        return this.successMessage();
    }

    public getCartProduct(productId: string): Locator {
        return this.cartProduct(productId);
    }

    public getCartPrice(productId: string): Locator {
        return this.cartPrice(productId);
    }

    public getCartQuantity(productId: string): Locator {
        return this.cartQuantity(productId);
    }

    public getCartTotal(productId: string): Locator {
        return this.cartTotal(productId);
    }

    public getCartTable(): Locator {
        return this.cartTable();
    }


    
    async emailSubscription(email: string) {
        await this.emailAddressField().fill(email);
        await this.subscribeBtn().click();
    }

    async clickProceedToCheckoutBtn() {
        await this.proceedToCheckoutBtn().click();
    }

    async clickRegisterLoginBtn() {
        await this.registerLoginBtn().click();
    }

    async clickRemoveProductBtn(productId: string) {
        await this.removeProductBtn(productId).click();
    }
}