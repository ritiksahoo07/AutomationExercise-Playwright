import { expect, test } from "../../fixtures/Fixtures"
import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";

test.describe('Test Case 1: Register User', () => {

    test('Verify Register User', async ({ homePage, loginPage, signupPage, accountCreatedPage, deleteAccountPage, page }) => {
        await homePage.clickSignupLoginBtn();
        await expect(loginPage.getNewSignupHeading()).toBeVisible();
        await loginPage.submitSignupForm();
        await expect(signupPage.getAccountInfoHeading()).toBeVisible();
        await signupPage.submitRegistrationForm();
        await expect(accountCreatedPage.getAccountCreatedHeading()).toBeVisible();
        await accountCreatedPage.clickContinueBtn();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();    
        await homePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
        await deleteAccountPage.clickContinueBtn();
    })
})

test.describe('Test Case 5: Register User with existing email', () => {
    
    test('Verify Register User with existing email', async ({ homePage, loginPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await expect(loginPage.getNewSignupHeading()).toBeVisible();
        await loginPage.submitSignupForm();
        await expect(loginPage.getDuplicateEmailMessage()).toBeVisible();
    })
})
