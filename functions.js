//syntax of function declaration
// function name() { 
//     //execution starts from here 
// }

// If var is declared inside a function, then it is local to that function and cannot be accessed outside of that function. 
// If var is declared outside of any function, then it is global and can be accessed from anywhere in the code. 
// If let or const is declared inside a block (e.g., inside an if statement or a for loop), then it is local to that block and cannot be accessed outside of that block. 
// If let or const is declared outside of any block, then it is global and can be accessed from anywhere in the code.


let addNumbers = (a, b) => {
    let c = a + b;
    return c;
}

let result = addNumbers(10, 20);
console.log(result);

//anonymous function: These functions do not have a name and are often used as arguments to other functions or as immediately invoked function expressions (IIFE).
let multiplyNumbers = function (a, b) { 
    let c = a * b;
    return c;
}
console.log(multiplyNumbers(10, 20));


//another way of writing the above function is using arrow function
let multiplyNumbers2 = (a, b) => {
    let c = a * b;
    return c;
}
console.log(multiplyNumbers2(15, 25));


// teach me more about functions




