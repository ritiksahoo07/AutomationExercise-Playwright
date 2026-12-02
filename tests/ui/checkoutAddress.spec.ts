import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 23: Verify address details in checkout page', () => {

    test('Verify address details in checkout page', async ({ homePage, loginPage, signupPage, 
        accountCreatedPage, cartPage, checkoutPage, deleteAccountPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await loginPage.submitSignupForm();
        await signupPage.submitRegistrationForm();
        await expect(accountCreatedPage.getAccountCreatedHeading()).toBeVisible();
        await accountCreatedPage.clickContinueBtn();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();
        for(const productId of ['1', '2', '3']){
            await homePage.addProductToCart(productId);
            await homePage.clickContinueShoppingBtn();
        }
        await homePage.clickCartBtn();
        await expect(page).toHaveURL(Url.CART_PAGE);
        await cartPage.clickProceedToCheckoutBtn();
        await expect(checkoutPage.getDeliveryName()).toContainText(`${TestData.TITLE}. ${TestData.FIRST_NAME} ${TestData.LAST_NAME}`);
        await expect(checkoutPage.getAddress()).toContainText(TestData.ADDRESS);
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.CITY)
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.STATE)
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.ZIPCODE)
        await expect(checkoutPage.getDeliveryCountry()).toContainText(TestData.COUNTRY);
        await expect(checkoutPage.getDeliveryPhone()).toContainText(TestData. MOBILE_NUMBER);
        await expect(checkoutPage.getBillingName()).toContainText(`${TestData.TITLE}. ${TestData.FIRST_NAME} ${TestData.LAST_NAME}`);
        await expect(checkoutPage.getBillingAddress()).toContainText(TestData.ADDRESS);
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.CITY)
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.STATE)
        await expect(checkoutPage.getDeliveryLocation()).toContainText(TestData.ZIPCODE)
        await expect(checkoutPage.getBillingCountry()).toContainText(TestData.COUNTRY);
        await expect(checkoutPage.getBillingPhone()).toContainText(TestData.MOBILE_NUMBER);
        await checkoutPage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
        await deleteAccountPage.clickContinueBtn();
    })
})