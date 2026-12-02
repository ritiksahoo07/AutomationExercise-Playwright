import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 21: Add review on product', () => {

    test('Add review on product', async ({ homePage, productsPage, productDetailsPage, page }) => {
        await homePage.clickProductBtn();
        await expect(page).toHaveURL(Url.PRODUCTS_PAGE); 
        await productsPage.clickViewProduct();
        await expect(productDetailsPage.getWriteReviewHeading()).toBeVisible();
        await productDetailsPage.submitReview();
        await expect(productDetailsPage.getReviewSuccessMessage()).toBeVisible();
    })
})