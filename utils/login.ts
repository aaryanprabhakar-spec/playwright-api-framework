import {page} from '@playwright/test'
export async function login(page:page,email:string,password:any){
    await page.goto('/login');
    await page.getByPlaceholder('Enter your email').fill(email);
    await page.getByPlaceholder('Enter your password').fill(password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    const sprous_login=page.waitForResponse('https://prodms.sprouts.ai/login/sprous-login');
    return await sprous_login;

}