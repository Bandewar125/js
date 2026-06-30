// teach me everything abount Objects in javascript

// An object is a collection of key-value pairs. It can contain properties and methods.
let person = {
    name: "John",
    age: 30,
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};

// Accessing properties
console.log(person.name); // "John"
console.log(person["age"]); // 30

// Calling a method
person.greet(); // "Hello, my name is John"

// Adding new properties and methods
person.job = "Developer"; // 
person.location= "New York";
console.log(person) // { name: 'John', age: 30, greet: [Function: greet], job: 'Developer', location: 'New York' }
person.sayHello = function() {
    console.log("Hello!");            
};
person.sayHello(); // "Hello!"                       

// Object constructor
function Car(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
    this.start = function() {
        console.log("Starting the car...");
    };      
}   

// Creating objects using the constructor
let car1 = new Car("Toyota", "Camry", 2022);
let car2 = new Car("Honda", "Civic", 2021);
console.log(car1.make); // "Toyota"
console.log(car1) 
car1.start(); // "Starting the car..."

// Object methods
let math = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    }
};
console.log(math.add(5, 3)); // 8
console.log(math.subtract(5, 3)); // 2

// Object.keys() and Object.values()
console.log(Object.keys(person)); // ["name", "age", "greet", "job", "sayHello"]
console.log(Object.values(person)); // ["John", 30, function() {...}, "Developer", function() {...}]

// Object.assign() to copy properties from one object to another
let person2 = {};
Object.assign(person2, person);
console.log(person2.name); // "John"

// Object destructuring
let { name, age } = person;
console.log(name); // "John"
console.log(age); // 30
delete person.location; 
console.log(person) // { name: 'John', age: 30, greet: [Function: greet], job: 'Developer' }

// Object.freeze() to prevent modifications to an object
Object.freeze(person);
person.name = "Jane"; // This will not change the name property
console.log(person.name); // "John"

// Object.seal() to prevent adding new properties to an object
Object.seal(person);
person.location = "New York"; // This will not add a new property
console.log(person.location); // undefined


//check whether a property exists in an object or not
console.log('gender' in person); // false
console.log('age' in person); // true

// Looping through object properties    
//syntax: for (let key in object) {
//     console.log(key + ": " + object[key]);
// }

for (let key in person) {
    console.log(person[key]);
}


let user = {
    firstName: "Alice",
    lastName: "Smith",
    userEmailId: "asmith@example.com",
    userMobileNumber: "1234567890",
    userAddress: "123 Main St, Anytown, USA",
    userCity: "Anytown",
    userState: "CA",
    userZipCode: "12345",
    userCountry: "USA",
    userPassword: "password123",
    userConfirmPassword: "password123",
    userDOB: "01/01/1990",
    userGender: "Female",
    userSecurityQuestion1: "What is your favorite color?",
    userSecurityAnswer1: "Blue",
    userSecurityQuestion2: "What is your mother's maiden name?",
    userSecurityAnswer2: "Smith",
    getFullName: function() { 
        userFullName = this.firstName + " " + this.lastName; //this is used to access the properties of the object within the method
        return userFullName;
    }

}

for (let key in user) { 
    if(user[key] == "CA"){
        user[key] = "Texas";
    }
}
console.log(user.userState) // Texas
