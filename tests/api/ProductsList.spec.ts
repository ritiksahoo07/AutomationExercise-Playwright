import { test, expect } from "@playwright/test";
import { ApiUrl } from "../../constants/api/ApiUrls";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";

test.describe('API 1: Get All Products List', () => {

    test('Get all products list', async ({ request }) => {
        const response = await request.get(ApiUrl.PRODUCTS_LIST);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(Array.isArray(body.products)).toBe(true);
        expect(body.products.length).toBeGreaterThan(0);
    })
})

test.describe('API 2: POST To All Products List', () => {

    test('Post to all products list', async ({ request }) => {
        const response = await request.post(ApiUrl.PRODUCTS_LIST);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_METHOD_NOT_ALLOWED);
        expect(body.message).toBe(ApiMessage.METHOD_NOT_SUPPORTED);
    })
})