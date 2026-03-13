import{test,expect} from '@playwright/test'
import fs from 'fs'


test('get_booking_details',async({request})=>{
    const data =JSON.parse(fs.readFileSync('BookingData.json','utf-8'));
    const booking_id=data.booking_id;
    const first_name=data.first_name;
    console.log(first_name);
    const request_body=await request.get(`https://restful-booker.herokuapp.com/booking`,{
        params:{
            firstname:first_name,
        }
    })
    const response_body=await request_body.json();
    console.log(response_body);


})