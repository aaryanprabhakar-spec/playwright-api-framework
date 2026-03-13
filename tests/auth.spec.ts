import {expect,test} from '@playwright/test'
import { login } from '../utils/login';


test('save_token',async({page})=>{
    await login(page, process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
    await page.context().storageState({ path: 'auth.json' });
})

