const userDetails = require("./classes.js");

// let u = new userDetails("Male");

// console.log(u.userCity);
// console.log(u.gender);


//inheritance in classes
class employeeDetails extends userDetails {
    //call parent class constructor using super keyword
    // if parent class has a constructor then we need to call it using super keyword in the child class constructor.
    constructor() {
        super("Male");
    }
    employeeId = "EMP001"
    employeeDepartment = "IT"
}

let emp = new employeeDetails();
console.log(emp.fullName);
console.log(emp.employeeId);
console.log(emp.userState);