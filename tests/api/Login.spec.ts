import test, { expect } from "@playwright/test";
import { ApiUrl } from "../../constants/api/ApiUrls";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";
import { InvalidData, LoginCredentials } from "../../constants/TestData";

test.describe('API 7: POST To Verify Login with valid details', () => {

    test('Post to verify login with valid details', async ({ request }) => {
        const response = await request.post(ApiUrl.LOGIN, {
            form: {
                email: LoginCredentials.LOGIN_EMAIL,
                password: LoginCredentials.LOGIN_PASSWORD
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(body.message).toBe(ApiMessage.LOGIN_USER_EXISTS);    
    })
})

test.describe('API 8: POST To Verify Login without email parameter', () => {

    test('Post to verify login without email parameter', async ({ request }) => {
        const response = await request.post(ApiUrl.LOGIN, {
            form: {
                password: LoginCredentials.LOGIN_PASSWORD
            }
        });
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_BAD_REQUEST); 
        expect(body.message).toBe(ApiMessage.LOGIN_CREDENTIALS_MISSING);
    })
})

test.describe('API 9: DELETE To Verify Login', () => {

    test('Delete to verify login', async ({ request }) => {
        const response = await request.delete(ApiUrl.LOGIN);
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_METHOD_NOT_ALLOWED);
        expect(body.message).toBe(ApiMessage.METHOD_NOT_SUPPORTED);
    })
})

test.describe('API 10: POST To Verify Login with invalid details', () => {

    test('Post to verify login with invalid details', async ({ request }) => {
        const response = await request.post(ApiUrl.LOGIN, {
            form: {
                email: InvalidData.EMAIL,
                password: InvalidData.PASSWORD
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_NOT_FOUND);
        expect(body.message).toBe(ApiMessage.LOGIN_USER_NOT_FOUND);
    })
})