import {test,expect} from '@playwright/test'
import fs from 'fs'
let booking_id;
let first_name;


test('create_booking',async({request})=>{
    const request_body=await request.post('https://restful-booker.herokuapp.com/booking',{
        data: {

            "firstname": "Sally",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2013-02-23",
                "checkout": "2014-10-23"
            },
            "additionalneeds": "Breakfast"

        }
    })
    const response_body=await request_body.json();
    console.log(response_body);
    console.log(response_body.bookingid)
    booking_id=response_body.bookingid;
    first_name=response_body.booking.firstname;
    fs.writeFileSync('BookingData.json',JSON.stringify({booking_id,first_name}));
    console.log(response_body.booking.firstname);
    console.log(response_body.booking.bookingdates.checkin);
    await expect(response_body).toHaveProperty('bookingid');
    await expect(response_body).toHaveProperty('booking');





})
