import { FilePath } from "../../constants/FilePaths";
import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"
import * as fs from 'fs'

test.describe('Test Case 24: Download Invoice after purchase order', () => {
    
    test('Download invoice', async ({ homePage, cartPage, loginPage, signupPage, 
        accountCreatedPage, checkoutPage, paymentPage, paymentDonePage, deleteAccountPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.addProductToCart('1');
        await homePage.clickContinueShoppingBtn();
        await homePage.clickCartBtn();
        await expect(page).toHaveURL(Url.CART_PAGE);
        await cartPage.clickProceedToCheckoutBtn();
        await cartPage.clickRegisterLoginBtn();
        await loginPage.submitSignupForm();
        await signupPage.submitRegistrationForm();
        await expect(accountCreatedPage.getAccountCreatedHeading()).toBeVisible();
        await accountCreatedPage.clickContinueBtn();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();
        await homePage.clickCartBtn();
        await cartPage.clickProceedToCheckoutBtn();
        await expect(checkoutPage.getDeliveryAddress()).toBeVisible();
        await expect(checkoutPage.getOrderReview()).toBeVisible();
        await checkoutPage.fillCommentAndPlaceOrder();
        await paymentPage.submitPayment();
        await expect(paymentDonePage.getSuccessMessage()).toBeVisible();
        await paymentDonePage.clickDownloadInvoice();
        expect(fs.existsSync(FilePath.INVOICE_PATH)).toBeTruthy();
        await paymentDonePage.clickContinueBtn();
        await homePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
    })
})