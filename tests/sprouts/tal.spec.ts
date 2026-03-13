import {test,expect}from '@playwright/test'

test('tal',async({request})=>{
    const response=await request.post('https://prodms.sprouts.ai/ui/getCustomizedTalAccountDetails',{
        headers:{
            'Authorization':'Bearer eyJhbGciOiJIUzUxMiJ9.eyJlbWFpbCI6ImFibWFkbWluQHNwcm91dHMuYWkiLCJmaXJzdE5hbWUiOiJTcHJvdXRzIiwibGFzdE5hbWUiOiJBZG1pbiIsIm1pZGRsZU5hbWUiOiIiLCJvcmdhbmlzYXRpb25JZCI6MSwicm9sZXMiOiJTdXBlcmFkbWluIiwicGVybWlzc2lvbiI6IiIsIm9yZ2FuaXphdGlvbk5hbWUiOiJTcHJvdXRzIiwib3JnYW5pemF0aW9uVW5pcXVlSUQiOiI1NGVlNjhlMmY4MTYyNThmNzQyNGNlY2E4MTcxNDU0ZCIsInN1YiI6ImFibWFkbWluQHNwcm91dHMuYWkiLCJpYXQiOjE3NzMzOTQ4NDksImV4cCI6MTc3MzQwMjA0OX0._nkPifPT9yjXKp8Te3HkOciJOicmOKz589qiicym67P2erDg_BVEYsj6Z2n4hr1Sy8n8oExBxRsUR5ggC9uxeQ'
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