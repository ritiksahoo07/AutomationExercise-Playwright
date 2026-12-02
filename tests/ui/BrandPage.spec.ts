import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 19: View & Cart Brand Products', () => {

    test('View & Cart Brand products', async ({ homePage, productsPage, brandPage, page }) => {
        await homePage.clickProductBtn();
        await expect(productsPage.getBrandsBlock()).toBeVisible();
        await productsPage.clickBrandPolo();
        await expect(page).toHaveURL(Url.BRAND_PAGE_POLO);
        await expect(brandPage.getBrandProductsContainer()).toBeVisible();
        await brandPage.clickBrandBiba();
        await expect(page).toHaveURL(Url.BRAND_PAGE_BIBA);
        await expect(brandPage.getBrandProductsContainer()).toBeVisible();
    })
})