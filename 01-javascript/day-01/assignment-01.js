// ===== API TEST REPORT =====
// Test Case ID: TC_101
// Module: Order Management
// Method: POST
// Expected Status Code: 201
// Actual Status Code: 201
// Response Time: 450
// Order Amount: 999
// Order Created: true
// Test Status: Passed
// ===========================
const testCaseID = 'TC_101'
const moduleName = 'Order Management'
const method = 'POST'
const expectedStatusCode = 201
let actualStatusCode = 201
let responseTime = 450
const orderAmount = 999
let orderCreated = true
let testStatus = 'Passed'

console.log("===== API TEST REPORT =====");

console.log(`Test Case ID: ${testCaseID}`);
console.log(`Module: ${moduleName}`);
console.log(`Method: ${method}`);
console.log(`Expected Status Code: ${expectedStatusCode}`);
console.log(`Actual Status Code: ${actualStatusCode}`);
console.log(`Response Time: ${responseTime} ms`);
console.log(`Order Amount: ${orderAmount}`);
console.log(`Order Created: ${orderCreated}`);
console.log(`Test Status: ${testStatus}`);

console.log("===========================");