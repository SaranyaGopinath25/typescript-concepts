"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Hello, world!');
let age = 20;
if (age < 50) {
    age += 10;
    console.log(`Your age is ${age}`);
}
function render(document) {
    console.log(document);
}
// Tuple -  Tuple is a special type of array that can have a fixed number of elements with different types.
// Gap - Adding 3rd element using push method doesn't complain any errors but it will be of type any and it will be added to the end of the tuple. So, it's not recommended to use push method to add elements to a tuple.
let user = [1, 'Typescript'];
user.push(2);
console.log(user);
// Enums - PascalCase
var Size;
(function (Size) {
    Size[Size["Small"] = 0] = "Small";
    Size[Size["Medium"] = 1] = "Medium";
    Size[Size["Large"] = 2] = "Large";
})(Size || (Size = {}));
let mySize = Size.Small;
console.log("My Size is " + mySize);
//Functions
function calculateTax(income, taxYear) {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.3;
}
calculateTax(50_000, 2023);
//For each of these values, what type will the TypeScript compiler infer?
let a = 100;
let b = 'Coffee';
let c = [true, false, false];
let d = { age: 10 };
let e = [3];
let f; //any Type
let g = []; //anyType
//What is the compilation error
let song = { title: 'My song' }; //Property 'releaseYear' is missing
let prices = [100, 200, 300];
prices[0] = 100; //String is not assignable to the type number
function myFunc(a, b) {
    return 0;
}
//# sourceMappingURL=index.js.map