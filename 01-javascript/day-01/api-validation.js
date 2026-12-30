const expectedStatusCode = 200
const actualStatusCode = "200"



const isStatusValid = expectedStatusCode === actualStatusCode
console.log(`Expected : ${expectedStatusCode}`)
console.log(`Actual : ${actualStatusCode}`)
console.log(`Status validation : ${isStatusValid}`)