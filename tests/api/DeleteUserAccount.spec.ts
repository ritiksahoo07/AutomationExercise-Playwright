import { ApiUrl } from "../../constants/api/ApiUrls";
import { ApiStatusCode } from "../../constants/api/ApiStatusCodes";
import { ApiMessage } from "../../constants/api/ApiMessages";
import { expect, test } from "../../fixtures/ApiFixtures";

test.describe('API 12: DELETE METHOD To Delete User Account', () => {

    test('Delete method to delete user account', async ({ request, deleteTestUser }) => {
        const response = await request.delete(ApiUrl.DELETE_USER, {
            form: {
                email: deleteTestUser.email,
                password: deleteTestUser.password
            }
        })
        expect(response.status()).toBe(ApiStatusCode.HTTP_OK);
        const body = await response.json();
        expect(body.responseCode).toBe(ApiStatusCode.RESPONSE_SUCCESS);
        expect(body.message).toBe(ApiMessage.ACCOUNT_DELETED);
    })  
})