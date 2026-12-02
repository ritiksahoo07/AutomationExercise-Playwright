import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 18: View Category Products', () => {
    
    test('View category products', async ({ homePage, categoryPage, page }) => {
        await expect(homePage.getCategorySection()).toBeVisible();
        await expect(homePage.getCategorySection()).toBeVisible();
        await homePage.selectWomenDressCategory();
        await expect(page).toHaveURL(Url.WOMEN_TOPS_CATEGORY_PAGE);
        await expect(categoryPage.getHeading()).toBeVisible();
        await categoryPage.clickMenTshirtCategory();
        await expect(page).toHaveURL(Url.MEN_TSHIRTS_CATEGORY_PAGE);
    })
})