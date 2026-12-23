import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class ProductsPage extends BasePage {

    constructor(page: Page){
        super(page);
    }



    private productsContainer(): Locator {
        return this.page.locator('.features_items');
    }

    private viewProduct(): Locator {
        return this.page.locator('a[href="/product_details/1"]');
    }

    private searchProductField(): Locator {
        return this.page.locator('#search_product');
    }

    private searchBtn(): Locator {
        return this.page.locator('#submit_search');
    }

    private addToCartBtn(productId: string): Locator {
        return this.page.locator(`.product-overlay [data-product-id="${productId}"].add-to-cart`)
    }

    private productCard(productId: string): Locator {
        return this.productsContainer().locator(`.single-products:has([data-product-id="${productId}"])`);
    }

    private brandsBlock(): Locator {
        return this.page.locator('.brands_products');
    }

    private brandPolo(): Locator {
        return this.page.locator('a[href="/brand_products/Polo"]');
    }



    public getProductsContainer(): Locator {
        return this.productsContainer();
    }

    public getBrandsBlock(): Locator {
        return this.brandsBlock();
    }



    async searchProduct(search: string) {
        await this.searchProductField().fill(search);
        await this.searchBtn().click();
    }

    async clickAddToCartBtn(productId: string) {
        await this.productCard(productId).hover();
        await this.addToCartBtn(productId).click();
    }

    async clickBrandPolo() {
        await this.brandPolo().click();
    }

    async clickViewProduct() {
        await this.viewProduct().click();
    }
}