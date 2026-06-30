const flag = true;

//i f else statement 
// if (flag) {
//     console.log("This is true");
// } else {
//     console.log("This is false");
// }

//switch statement
switch (flag) {
    case true:
        console.log("This is true");
        break;
    case false:
        console.log("This is false");
        break;
    // Default is used when the value of the expression does not match with any of the above cases.
    // It is optional and can be omitted if the programmer is certain that all possible cases are covered.
    // If the default clause is omitted and the value of the expression does not match with any of the above cases,
    // the execution of the switch statement will simply terminate without executing any code.
    default:
        console.log("This is default");
        break;
}


let fruit = "apple";
switch (fruit) {
    case "banana":
    case "orange":
        console.log("This is a common fruit.");
        break;
    case "apple":
        console.log("This apple is special.");
        break;
    default:
        console.log("Unknown fruit.");
}

// Output: This apple is special.
