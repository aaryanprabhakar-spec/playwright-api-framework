import {test,expect}from '@playwright/test'

test('tal',async({request})=>{
    const response=await request.post('https://prodms.sprouts.ai/ui/getCustomizedTalAccountDetails',{
        headers:{
            'Authorization':'Bearer eyJhbGciOiJIUzUxMiJ9.eyJlbWFpbCI6IjRkZWNAeW9wbWFpbC5jb20iLCJmaXJzdE5hbWUiOiJBcnlhbiIsImxhc3ROYW1lIjoiUHJhYmhha2FyIiwib3JnYW5pc2F0aW9uSWQiOjM5NTcsInJvbGVzIjoiQWRtaW4iLCJwZXJtaXNzaW9uIjoiIiwib3JnYW5pemF0aW9uTmFtZSI6IjRkZWNfdGVzdCIsIm9yZ2FuaXphdGlvblVuaXF1ZUlEIjoiNWIyZGVlOWNmNjg4Mzg4MTQ2ZThkOGQ4YmNmYWE5NjIiLCJzdWIiOiI0ZGVjQHlvcG1haWwuY29tIiwiaWF0IjoxNzczNDAxNTY5LCJleHAiOjE3NzM0MDg3Njl9.jjYfcooV00xTD1_cHCWhDVBM1JeSj28L1AkDfHNMq8n-ETXc0xAMhkiS0JtD3E_nsQiqq4A69Mo7uxoLCWkn_A'
                },
        data:{
                "uniqueID": "d4fb195ba7472d37d469c9a53a5446d8",
                "emailID": "abmadmin@sprouts.ai",
                "filterArray": [],
                "sortColumn": "name",
                "order": "ASC",
                "page": 0,
                "size": 20
            
        }

    })

    const response_body=await response.json();
    //console.log(response_body);
    const names=response_body.result.map((item:any)=>item.name);
    const domain=response_body.result.map((item:any)=>item.companyDomain);
    //console.log(domain);
    console.log(names);
    await expect(domain).toHaveLength(20);
    await expect(response.status()).toBe(200);
    await expect(domain).toBeTruthy();
})