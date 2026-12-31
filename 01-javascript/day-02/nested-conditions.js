const actualStatusCode = 200
const loginStatus = false
const responseTime = 450

if (actualStatusCode === 200) {
    if (loginStatus === true) {
        if (responseTime <= 500) {
            console.log("PASS: Login API validation successful");
        } else{
            console.log("FAIL: Response time exceeded");
        }
    } else{
        console.log("FAIL: Login unsuccessful");
    }
} else{
    console.log("FAIL: Incorrect status code");
}