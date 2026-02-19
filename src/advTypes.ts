
// Learn About
// Type Aliases
// Union, Intersection, Literal
// Nullish Coalescing, optional Chaining
// Type Assertion, Unknown, Never


//# Exercises
//Given the data below, define a type alias for representing users.

type User = {
    name : string,
    age : number,
    occupation ?: string
}


let users : User [] = [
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


//Birds fly. Fish swim. A Pet can be a Bird or Fish. Use type aliases to represent these
type Bird = {
    fly : () => void
}

type Fish = {
    swim : () => void
}

type Pet = Bird | Fish;



//Define a type for representing the days of week. Valid values are “Monday”, “Tuesday”,

type DaysOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

let today: DaysOfWeek = "Friday";

console.log("Today is "+today);


//Simplify the following code snippets:

//let user = getUser();
//console.log(user && user.address ? user.address.street : undefined);

//console.log(user?.address?.street);

//let x = foo !== null && foo !== undefined ? foo : bar();

//let x = foo ?? bar();

//What is the problem in this piece of code

let value: unknown = 'a';
if(typeof value === "string")
console.log(value.toUpperCase());
