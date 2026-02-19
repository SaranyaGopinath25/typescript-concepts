"use strict";
//# Exercises
//Given the data below, define a type alias for representing users.
Object.defineProperty(exports, "__esModule", { value: true });
let users = [
    {
        name: 'John Smith',
        age: 30,
        occupation: 'Software engineer'
    },
    {
        name: 'Kate Müller',
        age: 28
    }
];
console.log(users);
let today = "Friday";
console.log("Today is " + today);
//Simplify the following code snippets:
//let user = getUser();
//console.log(user && user.address ? user.address.street : undefined);
//console.log(user?.address?.street);
//let x = foo !== null && foo !== undefined ? foo : bar();
//let x = foo ?? bar();
//What is the problem in this piece of code
let value = 'a';
if (typeof value === "string")
    console.log(value.toUpperCase());
//# sourceMappingURL=advTypes.js.map