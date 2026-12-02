import { test, expect } from "@playwright/test";
test.describe('Post call example with Token', () => {
    test('Post call example with Token and Booking Id', async ({ request }) => {

        const authdata = {
            "username": "admin",
            "password": "password123"
        }
        const response =
            await request.post("https://restful-booker.herokuapp.com/auth", { headers: { "Content-Type": "application/json" }, data: authdata });

        console.log(response.status());

        const responseData = await response.json();

        expect(responseData.token).not.toBeNull();
    })
})

test.describe('booking id', () => {
    test('post call example with booking id', async ({ request }) => {

        const bookingData = {
            "firstname": "y",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2013-02-23",
                "checkout": "2014-10-23"
            },
            "additionalneeds": "Breakfast"
        }

        const response =
            await request.post("https://restful-booker.herokuapp.com/booking", { headers: { "Content-Type": "application/json" }, data: bookingData });

        console.log(response.status());

        const responseData = await response.json();

        console.log(responseData);

        expect(responseData.bookingId).not.toBeNull();

        expect(responseData.booking.firstname).toBe(bookingData.firstname);
        expect(responseData.booking.lastname).toBe(bookingData.lastname);
    })
})