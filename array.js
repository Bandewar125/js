// array can store anything

//const m = [1, 2, 3, 45, "Test", 'Smaple User', { fName: 'sai', lName: 'krishna'}];
//adding a key value pair which present in an array
//console.log(m);

// to add a new element in an array we can use push method
//m.push(22);
//console.log(m);

// to add a new element in an array at the beginning we can use unshift method
//m.unshift(120);
//console.log(m);

// to remove the last element from an array we can use pop method
//m.pop();
//console.log(m);

// to remove the first element from an array we can use shift method
//m.shift();
//console.log(m);

// to remove the element from an array we can use splice method
//m.splice(3, 1);
//console.log(m);

// to remove the element from an array we can use slice method
// var slice= m.slice(2, 6);
// console.log(slice);

// if (m.includes("Smaple User")) {
//     console.log("This is true");
// }
// else { 
//     console.log("This is false");
// }

let n = [9, 1, 2, 5, 3, 4, 5, 6, 2, 7, 8, 9, 9, 10];
let newN = n.sort((a, b) => a - b);
let order = n.sort((a, b) => b - a);
console.log("New Array is " + order);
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

//map function is used to create a new array by calling a function for every array element. It does not change the original array.
let mappedArray = n.map(n => n * 2);
console.log("New Mapped Array is: " + mappedArray);

// create a new arry with all the the even numbers and sum of all the even numbers in an array using reduce method
let requiredEvenNumberArry = n.filter(n => n % 2 == 0)
let sumOfEvenNumbers = requiredEvenNumberArry.reduce((x, y) => x + y, 0)
console.log("Even numbers are: " + sumOfEvenNumbers);

// Array chaining

let sumofOddNumbers = n.filter(n=>n%2 !=0).reduce((x,y)=>x+y,0);
console.log("Sum of odd numbers is: " + sumofOddNumbers);


