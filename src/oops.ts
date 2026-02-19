
//Learn About
// Class
// Constructor
// Methods
// Getter & setter methods
// Creating Objects of the class

//Exercise - Create a class for Bank Account

class Account{
    //Properties of the class
    // readonly id : number; //read only property - can only be assigned once and cannot be changed afterwards
    // name : string;
    // private _balance : number; // private property - can only be accessed within the class and not from outside the class
     nickname ?: string; //optional property
 
    // //constructor => Used to initialize the properties
    // constructor(id: number, name : string, balance : number){
    //     this.id = id;
    //     this.name = name;
    //     this._balance = balance;
    // }

    // Shorthand for constructor and properties
    constructor(
        public readonly id : number,
        public name : string,
        private _balance : number

    ){}

    //Methods of the class
    deposit (amount:number) : void{
        if(amount <= 0){
            throw new Error("Invalid amount");
        }
        this._balance += amount;

    }
    
    // getBalance() : number {
    //     return this._balance;
    // }

    // getter method for the private property _balance
    get balance() : number {
        return this._balance;
    }

}

// Creating Objects of the Account Class

let account = new Account(1, 'Saranya', 0);
account.deposit(100);
console.log("My Balance is "+account.balance);
console.log(account instanceof Account);