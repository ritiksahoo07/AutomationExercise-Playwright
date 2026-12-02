import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls"
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 10: Verify Subscription in home page', () => {
    
    test('Verify subscription in home page', async ({ homePage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await expect(homePage.getSubscriptionHeading()).toBeVisible();
        await homePage.emailSubscription(TestData.EMAIL);   
        await expect(homePage.getSuccessMessage()).toBeVisible();
    })
})