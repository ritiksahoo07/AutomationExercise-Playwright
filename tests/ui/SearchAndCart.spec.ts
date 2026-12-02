import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 20: Search Products and Verify Cart After Login', () => {

    test('Search products and verify cart after login', async ({ homePage, productsPage, 
        searchResultPage, cartPage, loginPage, page }) => {
        await homePage.clickProductBtn();
        await expect(page).toHaveURL(Url.PRODUCTS_PAGE);
        await productsPage.searchProduct(TestData.SEARCH_PRODUCT);
        await expect(searchResultPage.getSearchedProductsHeading()).toBeVisible();
        await expect(searchResultPage.getProductsContainer()).toBeVisible();
        await searchResultPage.addAllProductsToCart();
        await searchResultPage.clickCartBtn();
        await expect(cartPage.getCartTable()).toBeVisible();
        await cartPage.clickSignupLoginBtn();
        await loginPage.submitValidLoginForm();
        await homePage.clickCartBtn();
        await expect(cartPage.getCartTable()).toBeVisible();
    })
})