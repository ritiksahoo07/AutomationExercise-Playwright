import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 22: Add to cart from Recommended items', () => {
    
    test('Add to cart from recommended items', async ({ homePage, cartPage }) => {
        await expect(homePage.getRecommendedItemsSection()).toBeVisible();
        await homePage.addRecommendedProductToCart('2');
        await homePage.clickViewCartBtn();
        await expect(cartPage.getCartProduct('2')).toBeVisible();
    })
})