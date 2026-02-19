
// Learn About
/* Generic Classes, Functions, interface
Generic COnstraints
Extend Generic Classes
keyof Operator
Type Mapping
Generic Utility Types
*/

// Ex - 1
/* Convert the function below to a generic function:
function echo(arg) { return arg; } */

function echo<T>(arg : T): T{
    return arg;
}

/* Ex - 2
When compiling the following piece of code, we get an error saying ‘Property name
does not exist on type T’. How can we solve this problem?
function printName<T>(obj: T) {
console.log(obj.name);
} */

function printName<T extends {name : string}>(obj: T) {
console.log(obj.name);
}


/* Ex - 3
An Entity should have a unique identifier. The type of identifier, however, is dependent
on the use case. In some cases, the ID might be a number, in other cases, it might be a
string, GUID, etc. Represent the entity using a generic class. */

class Product<T>{

    constructor(public id : T){}
    
}

let pdt1 = new Product(1);
let pdt2 = new Product("First");


/* Ex - 4
Given the following interface, what does keyof User return?
interface User {
userId: number;
username: string;} */

interface User {
userId: number;
username: string;
}

// let property : keyof User;
let property : 'userId' | 'username';

