import {test,expect} from '@playwright/test'

test('checking balance',async({request})=>{
    const response=await request.get('https://prodms.sprouts.ai/cms/v1/credits/balance',{
        headers:{
            'x-customer-id':'5b2dee9cf688388146e8d8d8bcfaa962',
            'x-user-email':'4dec@yopmail.com',
            'Authorization':'Bearer eyJhbGciOiJIUzUxMiJ9.eyJlbWFpbCI6IjRkZWNAeW9wbWFpbC5jb20iLCJmaXJzdE5hbWUiOiJBcnlhbiIsImxhc3ROYW1lIjoiUHJhYmhha2FyIiwib3JnYW5pc2F0aW9uSWQiOjM5NTcsInJvbGVzIjoiQWRtaW4iLCJwZXJtaXNzaW9uIjoiIiwib3JnYW5pemF0aW9uTmFtZSI6IjRkZWNfdGVzdCIsIm9yZ2FuaXphdGlvblVuaXF1ZUlEIjoiNWIyZGVlOWNmNjg4Mzg4MTQ2ZThkOGQ4YmNmYWE5NjIiLCJzdWIiOiI0ZGVjQHlvcG1haWwuY29tIiwiaWF0IjoxNzczNDAxNTY5LCJleHAiOjE3NzM0MDg3Njl9.jjYfcooV00xTD1_cHCWhDVBM1JeSj28L1AkDfHNMq8n-ETXc0xAMhkiS0JtD3E_nsQiqq4A69Mo7uxoLCWkn_A'
        },
    });
    const response_body=await response.json();
    console.log(response_body);
    await expect(response_body).toHaveProperty('balance')
})