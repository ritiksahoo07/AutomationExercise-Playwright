import { test, expect } from "@playwright/test";

test('Delete example', async ({ request }) => {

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
        await request.post("https://restful-booker.herokuapp.com/booking",
             { headers: { "Content-Type": "application/json" }, data: newBookingData });

    const newBookingResponseJson = await newBookingResponse.json();

    const bookingId = newBookingResponseJson.bookingid;

    console.log(newBookingResponseJson);

    console.log("New booking id is " + bookingId);




    const deleteResponse = await request.delete("https://restful-booker.herokuapp.com/booking/"+bookingId, 
        {headers: {"Content-Type":"application/json","Cookie":"token="+authToken}});


        console.log(deleteResponse.status());
        
        expect(deleteResponse.status()).toBe(201);

        console.log(deleteResponse.statusText());

        expect(deleteResponse.statusText()).toBe("Created"); 




        console.log("*****************");




        const getResponse = await request.get("https://restful-booker.herokuapp.com/booking/"+bookingId);

        console.log(getResponse.status());
        expect(getResponse.status()).toBe(404);

        console.log(getResponse.statusText());
        expect(getResponse.statusText()).toBe("Not Found");

   
})