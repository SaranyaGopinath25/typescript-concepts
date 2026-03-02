
// Learn About
//Basic Types
// Tuple
// Enums
// Any


console.log('Hello, world!');

let age : number = 20;

if(age < 50) {
    age += 10;
    console.log(`Your age is ${age}`);
}

function render(document) {
    console.log(document);
}

// Tuple -  Tuple is a special type of array that can have a fixed number of elements with different types.
// Gap - Adding 3rd element using push method doesn't complain any errors but it will be of type any and it will be added to the end of the tuple. So, it's not recommended to use push method to add elements to a tuple.
let user: [number, string] = [1, 'Typescript'];
user.push(2);
console.log(user);


// Enums - PascalCase
const enum Size 
{
    Small = 0,
    Medium,
    Large
}

let mySize : Size = Size.Small;
console.log("My Size is "+mySize);


//Functions
function calculateTax (income : number, taxYear : number) : number{
    if(taxYear < 2022)
        return income * 1.2;
    return income* 1.3;
}

calculateTax(50_000, 2023);

//For each of these values, what type will the TypeScript compiler infer?
let a : number = 100;
let b : string = 'Coffee';
let c : [boolean, boolean,boolean] = [true, false, false];
let d : {
    age : number
} = {age: 10};
let e: [number] = [3];
let f; //any Type
let g = [] //anyType

//What is the compilation error
let song: {
title: string,
releaseYear?: number
} = { title: 'My song' }; //Property 'releaseYear' is missing

let prices = [100, 200, 300];
prices[0] = 100; //String is not assignable to the type number

function myFunc(a: number, b: number): number //must return a value
{
    return 0;
 }