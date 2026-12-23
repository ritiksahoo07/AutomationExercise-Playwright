import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 7: Verify Test Cases Page', () => {
    
    test('Verify Test Cases Page', async ({ homePage, adHandler, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickTestCasesBtn();
        await adHandler.closeAdIfPresent();
        await expect(page).toHaveURL(Url.TEST_CASES_PAGE);
    })
})