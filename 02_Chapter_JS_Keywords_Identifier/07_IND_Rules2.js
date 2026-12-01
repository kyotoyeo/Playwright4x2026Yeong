 

// short cut commant : ctrl+/ 
// allocate memory for a 
// store value 10 in memory
// evaluate console.log(a)
// Fetch value 10 from memory 
// send value to console output
// prints 10 in terminal / browser console
// cmd : node .\02_Chapter_JS_Keywords_Identifier/03_JS_Engine.js
// why : If you typed only node, Node starts its interactive prompt instead of running the file.


var name = "Pramod";

var firstName = "Pramod";
// var This_is_a_very_long_name_variable = "Pramod";

var lastName = "Dutta"; // CamelCase
console.log(name);
console.log(firstName);
// console.log(This_is_a_very_long_name_variable);
console.log(lastName);


// Naming Conventions (Cases)
// ============================================
// 1. camelCase (standard for JS variables and functions)
let userName = "camelCase";
let totalPrice = 99.99;
let isLoggedIn = true;
console.log(userName);
console.log(totalPrice);
console.log(isLoggedIn);



// 2. PascalCase (standard for JS classes and constructors)
let UserProfile = "PascalCase";
let ShoppingCart = "class name style";
console.log(UserProfile);
console.log(ShoppingCart);



// 3. snake_case (underscore separated)
let user_name = "snake_case";
let total_price = 49.99;
let is_logged_in = false;
console.log(user_name);
console.log(total_price);
console.log(is_logged_in);



// 4. SCREAMING_SNAKE_CASE (constants)
const MAX_SIZE = 100;
// MAX_SIZE  =90;
const API_KEY = "abc123";
const DATABASE_URL = "localhost";
console.log(MAX_SIZE);
console.log(API_KEY);
console.log(DATABASE_URL);

// 5. Hungarian Notation (prefix with type - older style)
let strName = "string prefix";
let bActive = true;       // boolean
let nCount = 5;           // number
let arrItems = [];        // array
console.log(strName);
console.log(bActive);
console.log(nCount);
console.log(arrItems);