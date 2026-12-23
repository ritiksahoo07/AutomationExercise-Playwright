import { TestData } from "../../constants/TestData";
import { Url } from "../../constants/Urls";
import { expect, test } from "../../fixtures/Fixtures"

test.describe('Test Case 11: Verify Subscription in Cart page', () => {

    test('Verify subscription in Cart page', async ({ homePage, cartPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickCartBtn();
        await expect(cartPage.getSubscriptionHeading()).toBeVisible();
        await cartPage.emailSubscription(TestData.EMAIL);
        await expect(cartPage.getSuccessMessage()).toBeVisible();
    })
})

test.describe('Test Case 12: Add Products in Cart', () => {
    
    test('Add product in cart test', async ({ homePage, productsPage, cartPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickProductBtn();
        await productsPage.clickAddToCartBtn("1");
        await productsPage.clickContinueShoppingBtn();
        await productsPage.clickAddToCartBtn("2");
        await productsPage.clickViewCartBtn();
        await expect(cartPage.getCartProduct("1")).toBeVisible();
        await expect(cartPage.getCartProduct("2")).toBeVisible();
        await expect(cartPage.getCartPrice("1")).toBeVisible();
        await expect(cartPage.getCartQuantity("1")).toBeVisible();
        await expect(cartPage.getCartTotal("1")).toBeVisible();
        await expect(cartPage.getCartPrice("2")).toBeVisible();
        await expect(cartPage.getCartQuantity("2")).toBeVisible();
        await expect(cartPage.getCartTotal("2")).toBeVisible();
    })
})

test.describe('Test Case 13: Verify Product quantity in Cart', () => {
    
    test('Verify product quantity in cart', async ({ homePage, cartPage, productDetailsPage, adHandler, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.clickViewProductBtn();
        await adHandler.closeAdIfPresent();
        await expect(page).toHaveURL(Url.PRODUCT_DETAIL_PAGE_1);
        await productDetailsPage.fillQuantityInput('4');
        await productDetailsPage.clickAddToCartBtn();
        await productDetailsPage.clickViewCartBtn();
        await expect(cartPage.getCartProduct('1')).toBeVisible();
        await expect(cartPage.getCartQuantity('1')).toHaveText(TestData.QUANTITY);
    })
})

test.describe('Test Case 17: Remove Products From Cart', () => {
    
    test('Remove products from cart', async ({ homePage, cartPage, page }) => {
        await expect(page).toHaveURL(Url.HOME_PAGE);
        await homePage.addProductToCart('1');
        await homePage.clickContinueShoppingBtn();
        await homePage.clickCartBtn();
        await expect(page).toHaveURL(Url.CART_PAGE);
        await cartPage.clickRemoveProductBtn('1');
        await expect(cartPage.getCartProduct('1')).not.toBeVisible();
    })
})