const actualStatusCode = 200 
const expectedStatusCode = 200
const responseTime = 500
const loginStatus = true

const testResult = actualStatusCode === expectedStatusCode ? "Pass" : "Fail"
const responseTimeResult = responseTime <= 500 ? "Pass" : "Fail"
const loginResult = loginStatus === true ? "Pass" : "Fail"
const overallTest = (
    testResult === "Pass" &&
    responseTimeResult === "Pass" &&
    loginResult === "Pass"
) ? "Pass" : "Fail";
console.log(`Status Code Validation: ${testResult}`);
console.log(`Response Time Validation: ${responseTimeResult}`);
console.log(`Login Status Validation: ${loginResult}`);
console.log(`Overall Test Result: ${overallTest}`);