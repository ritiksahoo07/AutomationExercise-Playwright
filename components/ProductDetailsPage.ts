import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { TestData } from "../constants/TestData";

export class ProductDetailsPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    private productName(): Locator {
        return this.page.locator('.product-information h2');
    }

    private category(): Locator {
        return this.page.locator('.product-information h2 + p'); 
    }

    private price(): Locator {
        return this.page.locator('.product-information span span');
    }

    private availability(): Locator {
        return this.page.locator('.product-information > span + p');
    }

    private condition(): Locator {
        return this.page.locator('.product-information p', { hasText: 'Condition:' });
    }

    private brand(): Locator {
        return this.page.locator('.product-information p', { hasText: 'Brand:' });
    }

    private quantityInput(): Locator {
        return this.page.locator('#quantity');
    }

    private addToCartBtn(): Locator {
        return this.page.locator('.btn.cart');
    }

    // private viewCartBtn(): Locator {
    //     return this.page.getByText('View Cart');
    // }

    private writeReviewHeading(): Locator {
        return this.page.locator('a[href="#reviews"]');
    }

    private nameField(): Locator {
        return this.page.getByPlaceholder('Your Name');
    }

    private emailField(): Locator {
        return this.page.locator('#review-form #email');
    }

    private reviewField(): Locator {
        return this.page.getByPlaceholder('Add Review Here!');
    }

    private submitBtn(): Locator {
        return this.page.locator('#button-review');
    }

    private reviewSuccessMessage(): Locator {
        return this.page.getByText('Thank you for your review.');
    }



    public getProductName(): Locator {
        return this.productName();
    }

    public getCategory(): Locator {
        return this.category();
    }

    public getPrice(): Locator {
        return this.price();
    }

    public getAvailability(): Locator {
        return this.availability();
    }

    public getCondition(): Locator {
        return this.condition();
    }

    public getBrand(): Locator {
        return this.brand();
    }

    public getWriteReviewHeading(): Locator {
        return this.writeReviewHeading();
    }

    public getReviewSuccessMessage(): Locator {
        return this.reviewSuccessMessage();
    }


    async fillQuantityInput(quantity: string) {
        await this.quantityInput().fill(quantity);
    }

    async clickAddToCartBtn() {
        await this.addToCartBtn().click();
    }

    // async clickViewCart() {
    //     await this.viewCartBtn().click();
    // }

    async submitReview() {
        await this.nameField().fill(TestData.USERNAME);
        await this.emailField().fill(TestData.EMAIL);
        await this.reviewField().fill(TestData.COMMENT);
        await this.submitBtn().click();
    }
}