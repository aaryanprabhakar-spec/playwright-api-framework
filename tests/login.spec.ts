import {expect,test} from '@playwright/test'
import { login } from '../utils/login';
import {validate_login } from '../utils/validator';
test('Login_check',async({page})=>{
    await login(page,process.env.USER_EMAIL!,process.env.USER_PASSWORD!)
    await expect(page).toHaveURL('https://abm.sprouts.ai/target-profiles/accounts');
})

test('check_api_response',async({page})=>{
    const body=await login(page,process.env.USER_EMAIL!,process.env.USER_PASSWORD!);
    const response= await body.json();
  //  console.log(response);
  validate_login(response);


})

