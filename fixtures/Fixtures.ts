import { test as base, expect } from "@playwright/test";
import { HomePage } from "../components/HomePage";
import { Url } from "../constants/Urls";
import { LoginPage } from "../components/LoginPage";
import { SignupPage } from "../components/SignupPage";
import { CartPage } from "../components/CartPage";
import { CheckoutPage } from "../components/CheckoutPage";
import { PaymentPage } from "../components/PaymentPage";
import { ProductDetailsPage } from "../components/ProductDetailsPage";
import { ProductsPage } from "../components/ProductsPage";
import { SearchResultPage } from "../components/SearchResultPage";
import { AccountCreatedPage } from "../components/AccountCreatedPage";
import { DeleteAccountPage } from "../components/DeleteAccountPage";
import { ContactUsPage } from "../components/ContactUsPage";
import { PaymentDonePage } from "../components/PaymentDonePage";
import { CategoryPage } from "../components/CategoryPage";
import { BrandPage } from "../components/BrandPage";
import { AdHandler } from "../utils/AdHandler";
import { RegisteredUser } from "../utils/RegisteredUser";
import { UserRegistration } from "../flows/UserRegistration";

type myFixture = {
    homePage: HomePage;
    loginPage: LoginPage;
    signupPage: SignupPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    paymentPage: PaymentPage;
    productDetailsPage: ProductDetailsPage;
    productsPage: ProductsPage;
    searchResultPage: SearchResultPage;
    accountCreatedPage: AccountCreatedPage;
    deleteAccountPage: DeleteAccountPage; 
    contactUsPage: ContactUsPage;
    paymentDonePage: PaymentDonePage;
    categoryPage: CategoryPage;
    brandPage: BrandPage;
    adHandler: AdHandler;
    registeredUser: RegisteredUser;
}

export const test = base.extend<myFixture> ({

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await homePage.navigateTo(Url.HOME_PAGE);
        await use(homePage);
    },

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    
    signupPage: async ({ page }, use) => {
        const signupPage = new SignupPage(page);
        await use(signupPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },

    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },

    paymentPage: async ({ page }, use) => {
        const paymentPage = new PaymentPage(page);
        await use(paymentPage);
    },

    productDetailsPage: async ({ page }, use) => {
        const productDetailsPage = new ProductDetailsPage(page);
        await use(productDetailsPage);
    },

    productsPage: async ({ page }, use) => {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },

    searchResultPage: async ({ page }, use) => {
        const searchResultPage = new SearchResultPage(page);
        await use(searchResultPage);
    },

    accountCreatedPage: async ({ page }, use) => {
        const accountCreatedPage = new AccountCreatedPage(page);
        await use(accountCreatedPage);
    },

    deleteAccountPage: async ({ page }, use) => {
        const deleteAccountPage = new DeleteAccountPage(page);
        await use(deleteAccountPage);
    },

    contactUsPage: async ({ page }, use) => {
        const contactUsPage = new ContactUsPage(page);
        await use(contactUsPage);
    },

    paymentDonePage: async ({ page }, use) => {
        const paymentDonePage = new PaymentDonePage(page);
        await use(paymentDonePage);
    },

    categoryPage: async ({ page }, use) => {
        const categoryPage = new CategoryPage(page);
        await use(categoryPage);
    },

    brandPage: async ({ page }, use) => {
        const brandPage = new BrandPage(page);
        await use(brandPage);
    },

    adHandler: async ({ page }, use) => {
        const adHandler = new AdHandler(page);
        await use(adHandler);
    },

    registeredUser: async ({ 
        loginPage, signupPage, accountCreatedPage, homePage}, use) => {

            const userRegistration = new UserRegistration(loginPage, signupPage);
            const registeredUser = new RegisteredUser(userRegistration);

            await homePage.clickSignupLoginBtn();
            await registeredUser.register();

            await expect(accountCreatedPage.getAccountCreatedHeading()).toBeVisible(); 
            
            await accountCreatedPage.clickContinueBtn();

            await homePage.clickLogoutBtn();
            await homePage.navigateTo(Url.HOME_PAGE);

            await use(registeredUser);
    }
})

export { expect } from "@playwright/test";