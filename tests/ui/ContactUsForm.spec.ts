import { Url } from "../../constants/Urls"
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 6: Contact Us Form', () => {

    test('Contact Us Form', async ({ homePage, contactUsPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickContactUsBtn();
        await expect(contactUsPage.getInTouchHeading()).toBeVisible();
        await contactUsPage.submitContactUsForm();
        await expect(contactUsPage.getSuccessAlert()).toBeVisible();
        await contactUsPage.clickHomeBtn();
        await expect(page).toHaveURL(Url.HOME_PAGE);
    })
})