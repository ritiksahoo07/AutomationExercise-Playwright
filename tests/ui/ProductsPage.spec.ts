import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 8: Verify All Products and product detail page', () => {

    test('Verify All Products and product detail page', async ({ homePage, productsPage, productDetailsPage, adHandler, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickProductBtn();
        await adHandler.closeAdIfPresent();
        await expect(page).toHaveURL(Url.PRODUCTS_PAGE);
        await expect(productsPage.getProductsContainer()).toBeVisible();
        await productsPage.clickViewProduct();
        await expect(page).toHaveURL(Url.PRODUCT_DETAIL_PAGE_1);
        await expect(productDetailsPage.getProductName()).toBeVisible();
        await expect(productDetailsPage.getCategory()).toBeVisible();
        await expect(productDetailsPage.getPrice()).toBeVisible();
        await expect(productDetailsPage.getAvailability()).toBeVisible();
        await expect(productDetailsPage.getCondition()).toBeVisible();
        await expect(productDetailsPage.getBrand()).toBeVisible();
    })
})

test.describe('Test Case 9: Search Product', () => {
    
    test('Verify search product', async ({ homePage, productsPage, searchResultPage, adHandler, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickProductBtn();
        await adHandler.closeAdIfPresent();
        await expect(page).toHaveURL(Url.PRODUCTS_PAGE);
        await productsPage.searchProduct(TestData.SEARCH_PRODUCT);
        await expect(searchResultPage.getSearchedProductsHeading()).toBeVisible();
        await expect(searchResultPage.getProductsContainer()).toBeVisible();
    })
})