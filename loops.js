//sysntax of while loop
// while (condition) {
//     //code to be executed
// }


// let i = 1;
// while (i <= 10) {
//     if (i >= 9) {
//         console.log(i);
//     }
//     i++
// }
 
const names = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace", "Heidi", "Ivan", "Judy", "Andrew", "Brain"];
let j = 0;

// while (j < names.length) { 
//     console.log(names[j]);
//     if (names[j].startsWith('B')) {
//         console.log(names[j]);
//         console.log("The name is " + names[j] + " and it is positioned at " + j);
//     }
//     j++;
// }


//syntax of the for loop
// for (initialization; condition; increment/decrement) {
//     //code to be executed
// }
let n = [9, 1, 2, 5, 3, 4, 5, 6, 2, 7, 8, 9, 9, 10];
let newN = n.sort((a, b) => a - b);
let m = n.sort((a, b) => b - a);
console.log("New Array is " + m);
console.log(newN);
let count =0

for (let a = 0; a < n.length; a++) { 
    
    if (n[a] % 2 == 0) { 
        console.log(n[a]);
        count++;
    }
    
}
console.log(count);

//sum of all the elements in an array
let sum = 0;
for (let c = 0; c < n.length; c++) { 
    sum = sum + n[c];

}
console.log("Sum of all elements is " + sum);

//sum of all the elements in an arry using reduce method
let total = n.reduce((d, f) => d + f, 0);  //here d is the accumulator and f is the current value. 0 is the initial value of the accumulator. If we do not provide the initial value, then the first element of the array will be used as the initial value and the iteration will start from the second element.
console.log("Sum of all elements is " + total);

//print the even numbers in an array using for loop
let evenNumbers = [];
for (let e = 0; e < n.length; e++) { 
    if (n[e] % 2 == 0) {
        console.log(n[e]);
        evenNumbers.push(n[e]);
    }

}
console.log("Even numbers are: " + evenNumbers);

// print the odd numbers in an array using for loop
let oddNumbers = [];
for (let f = 0; f < n.length; f++) { 
    if (n[f] % 2 != 0) {
        console.log(n[f]);
        oddNumbers.push(n[f]);
    }

}
console.log("Odd numbers are: " + oddNumbers);

// print the even numbers in an arry using filter method
let evenNumbers2 = n.filter(n => n % 2 == 0);
console.log("Even numbers are: " + evenNumbers2);
let oddNumbers2 = n.filter(n => n % 2 != 0); // odd numbers using filter method
console.log("Odd numbers are: " + oddNumbers2);

