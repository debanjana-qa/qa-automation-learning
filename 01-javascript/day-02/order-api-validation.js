// ===== ORDER API TEST DATA =====

const testCaseId = "TC_ORDER_001";
const moduleName = "Order Management";

// Expected values
const expectedMethod = "POST";
const expectedStatusCode = 201;
const maxResponseTime = 500;
const expectedOrderAmount = 999;
const expectedPaymentStatus = "SUCCESS";
const expectedOrderCreated = true;

// Actual values
const actualMethod = "POST";
const actualStatusCode = 201;
const actualResponseTime = 450;
const actualOrderAmount = 999;
const actualPaymentStatus = "SUCCESS";
const actualOrderCreated = true;

console.log("\n========== ORDER API TEST REPORT ==========");
console.log(`Test Case ID: ${testCaseId}`);
console.log(`Module: ${moduleName}`);
console.log("-------------------------------------------");

const validMethod = expectedMethod === actualMethod ? "PASS" : "FAIL"
console.log(`HTTP Method Validation: ${validMethod}`);

const validStatusCode = expectedStatusCode === actualStatusCode ? "PASS" : "FAIL"
console.log(`Status Code Validation: ${validStatusCode}`);

const validResponseTime = actualResponseTime <= maxResponseTime ? "PASS" : "FAIL"
console.log(`Response Time Validation: ${validResponseTime}`);

const validOrderAmt = expectedOrderAmount === actualOrderAmount ? "PASS" : "FAIL"
console.log(`Order Amount Validation: ${validOrderAmt}`);

// ===== PAYMENT STATUS VALIDATION =====

let paymentResult;

switch (actualPaymentStatus) {

    case expectedPaymentStatus:
        paymentResult = "PASS";
        console.log(`Payment Status Validation: ${paymentResult}`);
        break;

    case "FAILED":
        paymentResult = "FAIL";
        break;

    case "PENDING":
        paymentResult = "FAIL";
        break;

    case "CANCELLED":
        paymentResult = "FAIL";
        break;

    default:
        paymentResult = "FAIL";
}
const orderCreationResult =
    actualOrderCreated === expectedOrderCreated
        ? "PASS"
        : "FAIL";
        console.log(`Order Creation Validation: ${orderCreationResult}`);
// ===== OVERALL TEST RESULT =====

const overallTestResult = (
    validMethod === "PASS" &&
    validStatusCode === "PASS" &&
    validResponseTime === "PASS" &&
    validOrderAmt === "PASS" &&
    paymentResult === "PASS" &&
    orderCreationResult === "PASS"
) ? "PASS" : "FAIL"; 
console.log(`Overall Test Result: ${overallTestResult}`);

console.log("-------------------------------------------");
console.log("TEST EXECUTION SUMMARY");
console.log("-------------------------------------------");

let passCount = 0
let failedCount = 0
const validationResult = [
    validMethod,
    validStatusCode,
    validResponseTime,
    validOrderAmt,
    paymentResult,
    orderCreationResult
]

for(const result of validationResult){
    result === "PASS" ? passCount++ : failedCount++;
}

const totalValidations = passCount + failedCount;
console.log(`Total Validations: ${totalValidations}`);
console.log(`Passed: ${passCount}`);
console.log(`Failed: ${failedCount}`);
console.log(`Overall Test Result: ${overallTestResult}`);