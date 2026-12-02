import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class SearchResultPage extends BasePage {
    
    constructor(page: Page){
        super(page);
    }

    private searchedProductsHeading(): Locator {
        return this.page.getByText('Searched Products');
    }

    private productsContainer(): Locator {
        return this.page.locator('.features_items');
    }

    private viewProduct(): Locator {
        return this.page.locator('a[href="/product_details/1"]');
    }

    private async allAddToCartBtns(): Promise<Locator[]> {
        return this.page.locator('.product-overlay .add-to-cart').all();
    }

    private async allProductsCard(): Promise<Locator[]> {
        return this.page.locator('.single-products').all();
    }

    // private continueShoppingBtn(): Locator {
    //     return this.page.getByText('Continue Shopping');
    // }


    public getSearchedProductsHeading(): Locator {
        return this.searchedProductsHeading();
    }

    public getProductsContainer(): Locator {
        return this.productsContainer();
    }

    // async clickContinueShoppingBtn() {
    //     await this.continueShoppingBtn().click();
    // }


    async clickViewProduct() {
        await this.viewProduct().click();
    }

    async addAllProductsToCart() {
        const buttons = await this.allAddToCartBtns();
        const productCards = await this.allProductsCard();
        for(let i = 0; i < buttons.length; i++){
            await productCards[i].hover();
            await buttons[i].click();
            await this.clickContinueShoppingBtn();
        }
    }
}