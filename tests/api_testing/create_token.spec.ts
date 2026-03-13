import{test,expect} from '@playwright/test'
import fs from 'fs';
import { Create_token } from '../../utils/token';
let generated_token;

test('Create token',async({request})=>{
    const data ={
        "username": "admin",
        "password": "password123"
  }
     const token= await Create_token(request,data,'https://restful-booker.herokuapp.com/auth')

    // const request_body=await request.post('https://restful-booker.herokuapp.com/auth',{
    //     data: {
          
    //     }
    // })
    // const response_body=await request_body.json();
    // generated_token=response_body.token;
    fs.writeFileSync('Token.json',JSON.stringify({token}));
    console.log(token);
})