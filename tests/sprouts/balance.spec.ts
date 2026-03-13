import {test,expect} from '@playwright/test'

test('checking balance',async({request})=>{
    const response=await request.get('https://prodms.sprouts.ai/cms/v1/credits/balance',{
        headers:{
            'x-customer-id':'5b2dee9cf688388146e8d8d8bcfaa962',
            'x-user-email':'4dec@yopmail.com',
            'Authorization':'Bearer eyJhbGciOiJIUzUxMiJ9.eyJlbWFpbCI6IjRkZWNAeW9wbWFpbC5jb20iLCJmaXJzdE5hbWUiOiJBcnlhbiIsImxhc3ROYW1lIjoiUHJhYmhha2FyIiwib3JnYW5pc2F0aW9uSWQiOjM5NTcsInJvbGVzIjoiQWRtaW4iLCJwZXJtaXNzaW9uIjpbXSwib3JnYW5pemF0aW9uTmFtZSI6IjRkZWNfdGVzdCIsIm9yZ2FuaXphdGlvblVuaXF1ZUlEIjoiNWIyZGVlOWNmNjg4Mzg4MTQ2ZThkOGQ4YmNmYWE5NjIiLCJzdWIiOiI0ZGVjQHlvcG1haWwuY29tIiwiaWF0IjoxNzczMzk0MzIyLCJleHAiOjE3NzM0MDE1MjJ9.Sl5K6hwgzyDma9YX1ghnrJBkoKhKpwgy4SgzvpBUHfV4C8_u2wIJGHuaaLVMOQL9AHWHJctOYwtwhn3j2gDZbA'
        },
    });
    const response_body=await response.json();
    console.log(response_body);
    await expect(response_body).toHaveProperty('balance')
})