"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    //Properties of the class
    id;
    name;
    balance;
    //constructor => Used to initialize the properties
    constructor(id, name, balance) {
        this.id = id;
        this.name = name;
        this.balance = balance;
    }
    //Methods of the class
    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Invalid amount");
        }
        this.balance += amount;
    }
}
// Creating Objects of the Account Class
let account = new Account(1, 'Saranya', 0);
account.deposit(100);
console.log("My Balance is " + account.balance);
console.log("My Account is " + account);
//# sourceMappingURL=oops.js.map