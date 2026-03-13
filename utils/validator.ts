import { expect} from "@playwright/test";

export async function validate_login(body:any){
    if(body.status=='success'){
        expect (body.status).toBe('success')
        expect (body.message).toBe('Login Successfully')
    }
    if(body.status=='failed'){
        expect (body.status).toBe('failed')
        expect(body.message).toBe('Incorrect Password')
    }
}