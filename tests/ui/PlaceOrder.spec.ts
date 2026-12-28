import { LoginCredentials, TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 14: Place Order: Register while Checkout', () => {

    test('Register while checkout', async ({ homePage, cartPage, loginPage, signupPage,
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
        await paymentDonePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
        await deleteAccountPage.clickContinueBtn();
    })
})

test.describe('Test Case 15: Place Order: Register before Checkout', () => {

    test('Register before checkout', async ({ homePage, loginPage, signupPage,
        accountCreatedPage, cartPage, checkoutPage, paymentPage, paymentDonePage, deleteAccountPage, adHandler, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await loginPage.submitSignupForm();
        await signupPage.submitRegistrationForm();
        await expect(accountCreatedPage.getAccountCreatedHeading()).toBeVisible();
        await accountCreatedPage.clickContinueBtn();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();
        await homePage.addProductToCart('1');
        await homePage.clickCartBtn();
        await expect(page).toHaveURL(Url.CART_PAGE);
        await cartPage.clickProceedToCheckoutBtn();
        await expect(checkoutPage.getDeliveryAddress()).toBeVisible();
        await expect(checkoutPage.getOrderReview()).toBeVisible();
        await adHandler.closeAdIfPresent();
        await checkoutPage.fillCommentAndPlaceOrder();
        await expect(page).toHaveURL(Url.PAYMENT_PAGE);
        await paymentPage.submitPayment();
        await expect(paymentDonePage.getSuccessMessage()).toBeVisible();
        await paymentDonePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
        await deleteAccountPage.clickContinueBtn();
    })
})

test.describe('Test Case 16: Place Order: Login before Checkout', () => {

    test('Login before Checkout', async ({ homePage, loginPage, 
        cartPage, checkoutPage, paymentPage, paymentDonePage, deleteAccountPage, registeredUser, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await loginPage.submitValidLoginForm(
            registeredUser.getEmail(),
            registeredUser.getPassword()
        );
        await expect(homePage.getUserLoggedInText(LoginCredentials.LOGIN_USERNAME)).toBeVisible();
        await homePage.addProductToCart('1');
        await homePage.clickCartBtn();
        await expect(page).toHaveURL(Url.CART_PAGE);
        await cartPage.clickProceedToCheckoutBtn();
        await expect(checkoutPage.getDeliveryAddress()).toBeVisible();
        await expect(checkoutPage.getOrderReview()).toBeVisible();
        await checkoutPage.fillCommentAndPlaceOrder();
        await paymentPage.submitPayment();
        await expect(paymentDonePage.getSuccessMessage()).toBeVisible();
        await paymentDonePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
        await deleteAccountPage.clickContinueBtn();
    })
})