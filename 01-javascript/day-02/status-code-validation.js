const actualStatusCode = 999

if(actualStatusCode === 200){
    console.log("200: OK");
}else if (actualStatusCode === 201) {
    console.log("201: Resource Created");
} else if (actualStatusCode === 400) {
    console.log("400: Bad Request");
} else if (actualStatusCode === 401) {
    console.log("401: Unauthorized");
} else if (actualStatusCode === 403) {
    console.log("403: Forbidden")
} else if (actualStatusCode === 404) {
    console.log("404: Not Found")
} else if (actualStatusCode === 500) {
    console.log("500: Internal Server Error")
} else if (actualStatusCode === 503) {
    console.log("503: Service Unavailable")
} else {
    console.log(`${actualStatusCode}: Unexpected Status Code`);
}
