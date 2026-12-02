import test, { expect } from "@playwright/test";
import { ApiUrl } from "../../constants/api/ApiUrls";
import { TestData } from "../../constants/TestData";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";

test.describe('API 11: POST To Create/Register User Account', () => {

    test('Post to register user account', async ({ request }) => {
        const email = `testuser${Date.now()}@example.com`;
        const response = await request.post(ApiUrl.REGISTER_USER, {
            form: {
                name: TestData.USERNAME,
                email: email,
                password: TestData.PASSWORD,
                title: TestData.TITLE,
                birth_date: TestData.DAY,
                birth_month: TestData.MONTH,
                birth_year: TestData.YEAR,
                firstname: TestData.FIRST_NAME,
                lastname: TestData.LAST_NAME,
                company: TestData.COMPANY,
                address1: TestData.ADDRESS,
                address2: TestData.ADDRESS2,
                country: TestData.COUNTRY,
                zipcode: TestData.ZIPCODE,
                state: TestData.STATE,
                city: TestData.CITY,
                mobile_number: TestData.MOBILE_NUMBER
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_CREATED);
        expect(body.message).toBe(ApiMessage.USER_CREATED);
    })
})