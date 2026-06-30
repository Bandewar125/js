    //This is a my first LOC
console.log("This is a test message");
//variables in js
let name = "Sai Krishna";
console.log(name);
//rules for variables
//Canot be a reserved keyword
//Should be meaningful
//Should not start with a number
//canot contain space or hyphen (-)
//Are case sensitive
let firstName, lastName;
firstName = "Sai";
lastName = "Krishhhh";
console.log("Full name is " + firstName + " " + lastName);

let IntrestRate = 0.5;
console.log(IntrestRate);
const roi = 1;
//roi = 2;
console.log(roi);
console.log( roi+IntrestRate);

let Value = 100;
console.log(Value);
//reassign the value to a variable
Value = 500;
console.log(Value);

//Primitive/Value types  Reference types
//String, Number, Boolean, Null, Undefined fall umder primitive types

let UserName = "Sai Krishna"; // Strimg
let UserAge = 26; // Number
let IsMarried = false; // Boolean
let UserEmail = null; // Null is used when we want to clear the value
let UserAddress = undefined; // Undefined

//Objects, Arrays and Functions falls under reference types

let User = {
    UserName: "Sai Krishna",
    UserAge: 26,
    IsMarried: false,
}
console.log(User);
//Dot notation
User.UserName = "Sai";
console.log(User.UserName);

//Bracket Notation
User['UserAge'] = 27;
console.log(User['UserAge']);

//Arrays
let UsersList = ['Sai', 'Krishna', 'Test', 'User'];
UsersList[5] = 654;
//Here I have directly added to the 5th index and skipped 4th
// Array looks like  ['Sai', 'Krishna', 'Test', 'User', empty, 654]
//An aray can store all type of variables


console.log(UsersList[5]);
console.log(UsersList);
console.log(UsersList.length);

let UsersAge = [26, 27, 28, 29];
console.log(UsersAge);

//Functions

//creating a functions
function addNumbers() { 
    let a = 10;
    let b = 20;
    let c = a + b;
    console.log(c);
}

//execution of functions
addNumbers();

//prameterized function

function multiplyNumbers(a, b) {
    let c = a * b;
    console.log(c);
}

multiplyNumbers(100, 500);









    