import { ApiUrl } from "../../constants/api/ApiUrls";
import { TestData } from "../../constants/TestData";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { expect, test } from "../../fixtures/ApiFixtures";

test.describe('API 14: GET user account detail by email', () => {

    test('Get user account detail by email', async ({ request, apiUser }) => {
        const response = await request.get(ApiUrl.GET_USER_DETAIL, {
            params: {
                email: apiUser.email
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(body.user).toMatchObject({
            name: TestData.USERNAME,
            email: apiUser.email,
            title: TestData.TITLE,
            birth_day: TestData.DAY,
            birth_month: TestData.MONTH,
            birth_year: TestData.YEAR,
            first_name: TestData.FIRST_NAME,
            last_name: TestData.LAST_NAME,
            company: TestData.COMPANY,
            address1: TestData.ADDRESS,
            address2: TestData.ADDRESS2,
            country: TestData.COUNTRY,
            state: TestData.STATE,
            city: TestData.CITY,
            zipcode: TestData.ZIPCODE
        })
    })
})