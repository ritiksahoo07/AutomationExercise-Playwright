import test, { expect } from "@playwright/test"
import { ApiUrl } from "../../constants/api/ApiUrls"
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes"
import { ApiMessage } from "../../constants/api/ApiMessages"

test.describe('API 5: POST To Search Product', () => {
    
    test('Post to search product with search_product parameter', async ({ request }) => {
        const response = await request.post(ApiUrl.SEARCH_PRODUCT, {
            form: {
                search_product: 'top'
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(Array.isArray(body.products)).toBe(true);
        expect(body.products.length).toBeGreaterThan(0);
    })
})

test.describe('API 6: POST To Search Product without search_product parameter', () => {

    test('Post to search product without search_product parameter', async ({ request }) => {
        const response = await request.post(ApiUrl.SEARCH_PRODUCT);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_BAD_REQUEST);
        expect(body.message).toBe(ApiMessage.SEARCH_PRODUCT_PARAMETER_MISSING);
    })
})