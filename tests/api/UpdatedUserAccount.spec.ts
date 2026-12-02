import { ApiUrl } from "../../constants/api/ApiUrls";
import { UpdatedUserData } from "../../constants/TestData";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";
import { expect, test } from "../../fixtures/ApiFixtures";

test.describe('API 13: PUT METHOD To Update User Account', () => {

    test('Put method to update user account', async ({ request, apiUser }) => {
        const response = await request.put(ApiUrl.UPDATE_USER, {
            form: {
                name: UpdatedUserData.USERNAME,
                email: apiUser.email,
                password: apiUser.password,
                title: UpdatedUserData.TITLE,
                birth_date: UpdatedUserData.DAY,
                birth_month: UpdatedUserData.MONTH,
                birth_year: UpdatedUserData.YEAR,
                firstname: UpdatedUserData.FIRST_NAME,
                lastname: UpdatedUserData.LAST_NAME,
                company: UpdatedUserData.COMPANY,
                address1: UpdatedUserData.ADDRESS,
                address2: UpdatedUserData.ADDRESS2,
                country: UpdatedUserData.COUNTRY,
                zipcode: UpdatedUserData.ZIPCODE,
                state: UpdatedUserData.STATE,
                city: UpdatedUserData.CITY,
                mobile_number: UpdatedUserData.MOBILE_NUMBER
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(body.message).toBe(ApiMessage.USER_UPDATED);
    })
})