import { test, expect } from "@playwright/test"
import { ApiUrl } from "../../constants/api/ApiUrls"
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";

test.describe('API 3: Get All Brands List', () => {

    test('Get all brands list', async ({ request }) => {
        const response = await request.get(ApiUrl.BRANDS_LIST);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(Array.isArray(body.brands)).toBe(true);
        expect(body.brands.length).toBeGreaterThan(0);
    })
})

test.describe('API 4: PUT To All Brands List', () => {

    test('Put to all brands list', async ({ request }) => {
        const response = await request.put(ApiUrl.BRANDS_LIST);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_METHOD_NOT_ALLOWED);
        expect(body.message).toBe(ApiMessage.METHOD_NOT_SUPPORTED);
    })
})