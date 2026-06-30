//provide me interview question on arrays and strings in javascript and their answers with code examples for sr.SDET in product based company

//1. How to find the largest number in an array?
function findLargestNumber(arr) {
    let largest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}
console.log(findLargestNumber([3, 5, 7, 2, 8])); // 8

//2. How to find the smallest number in an array?
function findSmallestNumber(arr) {
    let smallest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }
    return smallest;
}
console.log(findSmallestNumber([3, 5, 7, 2, 8])); // 2      

//3. How to find the second largest number in an array?
function findSecondLargestNumber(arr) {
    let largest = arr[0];
    let secondLargest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
        } else if (arr[i] > secondLargest && arr[i] !== largest) {
            secondLargest = arr[i];
        }
    }
    return secondLargest;
}
console.log(findSecondLargestNumber([3, 5, 7, 2, 8])); // 7

//4. How to find the second smallest number in an array?
function findSecondSmallestNumber(arr) {
    let smallest = arr[0];
    let secondSmallest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            secondSmallest = smallest;
            smallest = arr[i];
        } else if (arr[i] < secondSmallest && arr[i] !== smallest) {
            secondSmallest = arr[i];
        }
    }
    return secondSmallest;
}
console.log(findSecondSmallestNumber([3, 5, 7, 2, 8])); // 3

//5. How to remove duplicates from an array?
function removeDuplicates(arr) {
    let uniqueArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (uniqueArr.indexOf(arr[i]) === -1) {
            uniqueArr.push(arr[i]);
        }
    }
    return uniqueArr;
}
console.log(removeDuplicates([1, 2, 3, 2, 4, 1])); // [1, 2, 3, 4]

//6. How to find the frequency of each element in an array?
function findFrequency(arr) {
    let frequency = {};
    for (let i = 0; i < arr.length; i++) {
        if (frequency[arr[i]]) {
            frequency[arr[i]]++;
        } else {
            frequency[arr[i]] = 1;
        }
    }
    return frequency;
}
console.log(findFrequency([1, 2, 3, 2, 4, 1])); // { '1': 2, '2': 2, '3': 1, '4': 1 }

//7. How to find the sum of all elements in an array?
function findSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log(findSum([1, 2, 3, 4])); // 10

//8. How to find the average of all elements in an array?
function findAverage(arr) {
    let sum = findSum(arr);
    return sum / arr.length;
}
console.log(findAverage([1, 2, 3, 4])); // 2.5

//9. How to reverse an array?
function reverseArray(arr) {
    let reversedArr = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversedArr.push(arr[i]);
    }
    return reversedArr;
}
console.log(reverseArray([1, 2, 3, 4])); // [4, 3, 2, 1]

//10. How to check if an array is sorted?
function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
}
console.log(isSorted([1, 2, 3, 4])); // true
console.log(isSorted([4, 3, 2, 1])); // false          
 


function findingSecondSmallest(arr) {
    arr.sort((a, b) => a - b);
    return arr[1];

}

console.log(findingSecondSmallest([3, 5, 7, 2, 8, -15, 20, -10])); // 3
