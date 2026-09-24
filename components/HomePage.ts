import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";

export class HomePage extends BasePage {
    
    constructor(page: Page){
        super(page);
    }

    

    private logoutBtn(): Locator {
        return this.page.getByText(' Logout');
    }
    
    private contactUsBtn(): Locator {
        return this.page.getByText(' Contact us');
    }

    private testCasesBtn(): Locator {
        return this.page.locator('a[href="/test_cases"]:not(.test_cases_list)');
    }

    private adCloseBtn(): Locator {
        return this.page.locator('[title="Advertisement"]').nth(1).contentFrame().locator('#dismiss-button-element');
    }

    private productBtn(): Locator {
        return this.page.locator('.card_travel');
    }

    private subscriptionHeading(): Locator {
        return this.page.locator('#footer').getByRole('heading', { name: 'Subscription', exact: true});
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

    private viewProductBtn(): Locator {
        return this.page.locator('a[href="/product_details/1"]');
    }

    private productCard(productId: string): Locator {
        return this.page.locator(`.features_items .single-products:has([data-product-id="${productId}"])`);
    }

    private addToCartBtn(productId: string): Locator {
        return this.page.locator(`.product-overlay [data-product-id="${productId}"].add-to-cart`)
    }

    private categorySection(): Locator {
        return this.page.locator('.left-sidebar #accordian');
    }

    private womenCategory(): Locator {
        return this.page.locator('a[href="#Women"]');
    }

    private womenTopsLink(): Locator {
        return this.page.locator('a[href="/category_products/2"]')
    }

    private recommendedItemsSection(): Locator {
        return this.page.locator('.recommended_items');
    }

    private recommendedSectionAddToCartBtn(productId: string): Locator {
        return this.page.locator(`.recommended_items [data-product-id="${productId}"].add-to-cart`);
    }

    private scrollUpBtn(): Locator {
        return this.page.locator('#scrollUp');
    }

    private mainHeading(): Locator {
        return this.page.locator('.item.active h2').first();
    }




    public getSubscriptionHeading(): Locator {
        return this.subscriptionHeading();
    }

    public getSuccessMessage(): Locator {
        return this.successMessage();
    }

    public getCategorySection(): Locator {
        return this.categorySection();
    }

    public getRecommendedItemsSection(): Locator {
        return this.recommendedItemsSection();
    }

    public getMainHeading(): Locator {
        return this.mainHeading();  
    }
    



    async clickLogoutBtn() {
        await this.logoutBtn().click();
    }

    async clickContactUsBtn() {
        await this.contactUsBtn().click();
    }

    async clickTestCasesBtn() {
        await this.testCasesBtn().click();
    }

    async clickProductBtn() {
        await this.productBtn().click();
    }

    async closeAdIfPresent() {
        try{
            await this.adCloseBtn().waitFor({ state: 'visible', timeout: 3000 });
            await this.adCloseBtn().click();
        }
        catch {
            console.log('Ad overlay did not appear within 3 seconds. Moving forward.');
        }
    }

    async emailSubscription(email: string) {
        await this.emailAddressField().fill(email);
        await this.subscribeBtn().click();
    }

    async clickViewProductBtn() {
        await this.viewProductBtn().click();
    }

    async addProductToCart(productId: string) {
        await this.productCard(productId).hover();
        await this.addToCartBtn(productId).click();
    }

    async clickContinueShoppingBtn() {
        await this.continueShoppingBtn().click();
    }

    async selectWomenDressCategory() {
        await this.womenCategory().click();
        await this.womenTopsLink().click();
    }

    async addRecommendedProductToCart(productId: string) {
        await this.recommendedSectionAddToCartBtn(productId).click();
    }

    async clickScrollUpBtn() {
        await this.scrollUpBtn().click();
    }

    async scrollToBottom() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    async scrollToTop() {
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

}