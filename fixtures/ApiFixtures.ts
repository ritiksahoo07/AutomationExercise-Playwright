import { test as base, expect } from "@playwright/test"
import { TestData } from "../constants/TestData";
import { ApiUrl } from "../constants/api/ApiUrls";
import { ApiStatusCode } from "../constants/api/ApiStatusCodes";
import { ApiMessage } from "../constants/api/ApiMessages";


type myApiFixtures = {
    apiUser: {
        email: string;
        password: string;
    }

    deleteTestUser: {
        email: string;
        password: string;
    }
}

export const test = base.extend<myApiFixtures>({

    apiUser: async ({ request }, use) => {
        const userData = {
            ...TestData,
            EMAIL: `testuser${Date.now()}@example.com`
        }
        const response = await request.post(ApiUrl.REGISTER_USER, {
            form: {
                name: userData.USERNAME,
                email: userData.EMAIL,
                password: userData.PASSWORD,
                title: userData.TITLE,
                birth_date: userData.DAY,
                birth_month: userData.MONTH,
                birth_year: userData.YEAR,
                firstname: userData.FIRST_NAME,
                lastname: userData.LAST_NAME,
                company: userData.COMPANY,
                address1: userData.ADDRESS,
                address2: userData.ADDRESS2,
                country: userData.COUNTRY,
                zipcode: userData.ZIPCODE,
                state: userData.STATE,
                city: userData.CITY,
                mobile_number: userData.MOBILE_NUMBER
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_CREATED);
        expect(body.message).toBe(ApiMessage.USER_CREATED);
        await use({
            email: userData.EMAIL,
            password: userData.PASSWORD
        });
        const deleteResponse = await request.delete(ApiUrl.DELETE_USER, {
            form: {
                email: userData.EMAIL,
                password: userData.PASSWORD
            }
        })
        expect(deleteResponse.status()).toBe(ApiStatusCode.HTTP_OK);
        const deleteBody = await deleteResponse.json();
        expect(deleteBody.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(deleteBody.message).toBe(ApiMessage.ACCOUNT_DELETED);
    },

    deleteTestUser: async ({ request }, use) => {
        const userData = {
            ...TestData,
            EMAIL: `userTest${Date.now()}@example.com`
        }
        const response = await request.post(ApiUrl.REGISTER_USER, {
            form: {
                name: userData.USERNAME,
                email: userData.EMAIL,
                password: userData.PASSWORD,
                title: userData.TITLE,
                birth_date: userData.DAY,
                birth_month: userData.MONTH,
                birth_year: userData.YEAR,
                firstname: userData.FIRST_NAME,
                lastname: userData.LAST_NAME,
                company: userData.COMPANY,
                address1: userData.ADDRESS,
                address2: userData.ADDRESS2,
                country: userData.COUNTRY,
                zipcode: userData.ZIPCODE,
                state: userData.STATE,
                city: userData.CITY,
                mobile_number: userData.MOBILE_NUMBER
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_CREATED);
        expect(body.message).toBe(ApiMessage.USER_CREATED);
        await use({
            email: userData.EMAIL,
            password: userData.PASSWORD
        })
    }
})

export { expect } from "@playwright/test";