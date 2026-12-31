const expectedStatusCode = 200
// const actualStatusCode = 200
// const actualStatusCode = 201
// const actualStatusCode = 400
// const actualStatusCode = 401
const actualStatusCode = 500

if(expectedStatusCode === actualStatusCode){
    console.log("PASS: Status code is correct")
}else{
    console.log("FAIL: Status code is incorrect");
}