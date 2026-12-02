import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 25: Verify Scroll Up using Arrow button and Scroll Down functionality', () => {

    test('Verify scroll', async ({ homePage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.scrollToBottom();
        await expect(homePage.getSubscriptionHeading()).toBeVisible();
        await homePage.clickScrollUpBtn();
        await expect(homePage.getMainHeading()).toBeVisible();
    })
})

test.describe('Test Case 26: Verify Scroll Up without Arrow button and Scroll Down functionality', () => {
    
    test('Verify scroll to top', async ({ homePage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.scrollToBottom();
        await expect(homePage.getSubscriptionHeading()).toBeVisible();
        await homePage.scrollToTop();
        await expect(homePage.getMainHeading()).toBeVisible();
    })
})