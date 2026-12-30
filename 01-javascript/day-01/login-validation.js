const expectedStatusCode = 200
const actualStatusCode = 200
const expectedResponseTime = 500
const actualResponseTime = 500
const loginStatus = true
const actualLoginStatus = true


const isStatusValid = expectedStatusCode === actualStatusCode
const isResponseTimeValid = actualResponseTime <= expectedResponseTime
const isLoginValid = loginStatus===actualLoginStatus
const testStatus = isStatusValid && isResponseTimeValid && isLoginValid
console.log("===== LOGIN API VALIDATION =====")
console.log(`Status Code Valid: ${isStatusValid}`)
console.log(`Response Time Valid: ${isResponseTimeValid}`);
console.log(`Login Successful: ${isLoginValid}`);
console.log(`Overall Test Result: ${testStatus}`);