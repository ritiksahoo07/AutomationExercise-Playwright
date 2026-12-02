import { test, expect } from "@playwright/test";

test('Put example', async ({ request }) => {

    const authData = {
        "username": "admin",
        "password": "password123"
    }

    const response =
        await request.post("https://restful-booker.herokuapp.com/auth", { headers: { "Content-Type": "application/json" }, data: authData });

    const jsonResp = await response.json();

    const authToken = jsonResp.token;

    console.log("Token is " + authToken);



    const newBookingData = {
        "firstname": "kim",
        "lastname": "jong-un",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2008-01-01",
            "checkout": "2009-01-01"
        },
        "additionalneeds": "Breakfast"
    }



    const newBookingResponse =
        await request.post("https://restful-booker.herokuapp.com/booking", { headers: { "Content-Type": "application/json" }, data: newBookingData });

    const newBookingResponseJson = await newBookingResponse.json();

    const bookingId = newBookingResponseJson.bookingid;

    console.log(newBookingResponseJson);

    console.log("New booking id is " + bookingId);





    const updatedBookingData = {
        "firstname": "kim",
        "lastname": "jong-un",
        "totalprice": 400,
        "depositpaid": false,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Dinner"
    }


    const updatedResponse = await request.put("https://restful-booker.herokuapp.com/booking/" + bookingId,
        { headers: { "Content-Type": "application/json", "Accept": "application/json", "Cookie": "token=" + authToken }, data:updatedBookingData });


        const updatedResponseJson = await updatedResponse.json();

        console.log(updatedResponseJson);



        expect(updatedResponseJson.totalprice).toBe(updatedBookingData.totalprice);
        expect(updatedResponseJson.additionalneeds).toBe(updatedBookingData.additionalneeds);






})