# Day 01 - JavaScript Fundamentals for QA

**Learning Date:** 30 December 2026

## Concepts Learned

- JavaScript variables: let, const and var
- Data types
- Console logging
- Template literals
- Comparison operators
- Strict equality and type validation
- Logical operators
- Boundary value analysis
- ReferenceError debugging

## Practical Exercises

- Basic JavaScript programming
- API status code validation
- Order management test data
- Login API response validation
- Response time boundary testing

## Boundary Value Analysis

Maximum allowed response time: 500 ms.

| Actual Time | Expected Validation | Actual Validation | Test Result |
|---|---|---|---|
| 499 ms | true | true | PASS |
| 500 ms | true | true | PASS |
| 501 ms | false | false | PASS |
| 650 ms | false | false | PASS |

## Key Learnings

- JavaScript is case-sensitive.
- Strict equality compares both value and type.
- Successful code execution does not guarantee correct logic.
- Boundary values help identify validation defects.
- Negative scenarios can pass when the actual result matches the expected result.

## How to Execute

From this directory, run:

`node login-validation.js`

## Tools Used

- JavaScript
- Node.js
- Visual Studio Code
- Git
- GitHub

## Status

Completed.
