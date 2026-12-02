import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls"
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 2: Login User with correct email and password', () => {

    test('Verify Login With Valid Credentials', async ({ homePage, loginPage, deleteAccountPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await expect(loginPage.getLoginHeading()).toBeVisible();
        await loginPage.submitValidLoginForm();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();
        await homePage.clickDeleteAccountBtn();
        await expect(deleteAccountPage.getAccountDeletedHeading()).toBeVisible();
    })
})    

test.describe('Test Case 3: Login User with incorrect email and password', () => {

    test('Verify Login With Invalid Credentials', async ({ homePage, loginPage, page}) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await expect(loginPage.getLoginHeading()).toBeVisible();
        await loginPage.submitInvalidLoginForm();
        await expect(loginPage.getInvalidCredentialsMessage()).toBeVisible();
    })
})

test.describe('Test Case 4: Logout User', () => {
    test('Verify Logout User', async ({ homePage, loginPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickSignupLoginBtn();
        await expect(loginPage.getLoginHeading()).toBeVisible();
        await loginPage.submitValidLoginForm();
        await expect(homePage.getUserLoggedInText(TestData.USERNAME)).toBeVisible();
        await homePage.clickLogoutBtn();
        await expect(page).toHaveURL(Url.LOGIN_PAGE);
    })
})
