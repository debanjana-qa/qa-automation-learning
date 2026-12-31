const actualStatusCode = 100

switch (actualStatusCode) {
    case 200:
        console.log("200: OK");
        break;
        
    case 201:
        console.log("201: Resource Created");
        break;
        
    case 400:
        console.log("400: Bad Request");
        break;
    
    default:
        console.log(`${actualStatusCode}: Unexpected Status Code`);
}