import {test,expect} from '@playwright/test'
import { readFileSync } from 'node:fs'
import fs from 'fs'


test('update booking',async({request})=>{
    const data=JSON.parse(readFileSync('BookingData.json','utf-8'));
    const bookingid=data.booking_id;
   //console.log(bookingid);
    const data1=JSON.parse(readFileSync('Token.json','utf-8'));
   // console.log(data1);
    const token=data1.token;
   // console.log(token);
    const request_body=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`,{
        data:{
            firstname: "Hardik",
            lastname: "Bajaj",
            totalprice: 33,
            depositpaid: true,
            bookingdates: {
                checkin: "2018-01-01",
                checkout: "2019-01-01"
            },
            additionalneeds: "Breakfast"
        },
        headers:{
            Cookie: `token=${token}`
        }
    })
})