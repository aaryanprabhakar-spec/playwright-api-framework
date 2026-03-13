export async function Create_token(request,data:any,url){
    const request_body=await request.post(`${url}`,{
        data:data
    });
    const response_body=await request_body.json();
    //console.log(response_body);
   return response_body.token;

}