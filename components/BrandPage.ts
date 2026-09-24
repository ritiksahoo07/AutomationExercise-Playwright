import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class BrandPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    private brandProductsContainer(): Locator {
        return this.page.locator('.features_items');
    }

    private brandBiba(): Locator {
        return this.page.locator('a[href="/brand_products/Biba"]');
    }


    public getBrandProductsContainer(): Locator {
        return this.brandProductsContainer();
    }


    async clickBrandBiba() {
        await this.brandBiba().click();
    }
}