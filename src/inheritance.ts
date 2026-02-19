
// Learn About
// Inheritance

// Exercise - Person class extended to Student & Teacher

class Person {

    constructor(public firstName : string, public lastName : string){

    }

    get fullName(){
        return this.firstName+" "+this.lastName;
    }

    walk(){
        console.log("Walking ....");
    }
}

class Student extends Person {

    constructor(public studentId : number, firstName : string, lastName: string){
        super(firstName,lastName);
    }

    takeTest(){
        console.log(" Taking test");
    }
}

class Teacher extends Person{

    // Method overriding - same method name in the child class with different implementation 
    override get fullName(){
        return "Professor " + super.fullName;
    }
}

let teacher = new Teacher("John", "Smith");
console.log(teacher.fullName);



