import { Locator, Page } from "@playwright/test";

export class BasePage {
    protected page: Page;

    constructor(page: Page){
        this.page = page;
    }

    protected cartBtn(): Locator {
        return this.page.locator('a[href="/view_cart"]:has(i)');
    }

    protected signupLogin(): Locator{
        return this.page.getByText(" Signup / Login");
    }

    protected viewCartBtn(): Locator {
        return this.page.locator('a').filter({ hasText: 'View Cart' });
    }

    protected continueShoppingBtn(): Locator {
        return this.page.getByText('Continue Shopping');
    }

    protected deleteAccount(): Locator {
        return this.page.getByText(' Delete Account');
    }

    protected userLoggedInText(username: string): Locator {
        return this.page.getByText(` Logged in as ${username}`);
    }

    

    public getUserLoggedInText(username: string): Locator {
        return this.userLoggedInText(username);
    }



    async navigateTo(url: string) {
        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        });
    }

    async clickCartBtn() {
        await this.cartBtn().click();
    }

    async clickSignupLoginBtn() {
        await this.signupLogin().click();
    }

    async clickViewCartBtn() {
        await this.viewCartBtn().click();
    }

    async clickContinueShoppingBtn() {
        await this.continueShoppingBtn().click();
    }

    async clickDeleteAccountBtn() {
        await this.deleteAccount().click();
    }
}