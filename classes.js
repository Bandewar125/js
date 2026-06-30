//classes are introduced in ES6

//exporting the class to be used in other files
module.exports = class userDetails { 
    firstName= "Alice"
    lastName= "Smith"
    userEmailId= "asmith@example.com"
    userMobileNumber= "1234567890"
    userAddress= "123 Main St, Anytown, USA"
    userCity= "Anytown"
    userState= "CA"
    userZipCode= "12345"
    userCountry= "USA"
    userPassword= "password123"
    userConfirmPassword= "password123"
    userDOB = "01/01/1990"
    //getter is a property that is used to get the value of a property. It is defined using the get keyword.
    get fullName() {  
        return this.firstName + " " + this.lastName;
    }

    //constructor is a special method that is called when an instance of the class is created. 
    // It is used to initialize the properties of the class.
    //constructor is a keyword that is used to define a constructor method in a class.
    // what are the instant variables in the class?
    // instant variables are the properties of the class that are defined outside the constructor method.
    // They are also called as class properties or class fields.
    constructor(userGender) { 
        this.gender = userGender;
    }
}

// let user = new userDetails("Female");
// console.log(user.userState);
// console.log(user.fullName);
// console.log(user.gender);


