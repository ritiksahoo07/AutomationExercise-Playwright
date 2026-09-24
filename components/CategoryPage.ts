import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class CategoryPage extends BasePage {

    constructor(page: Page){
        super(page);
    }

    private heading(): Locator {
        return this.page.locator('h2.title');
    }

    private menCategory(): Locator {
        return this.page.locator('a[href="#Men"]');
    }

    private menTshirtsLink(): Locator {
        return this.page.locator('a[href="/category_products/3"]');
    }


    public getHeading(): Locator {
        return this.heading();
    }


    async clickMenTshirtCategory() {
        await this.menCategory().click();
        await this.menTshirtsLink().click();
    }
}