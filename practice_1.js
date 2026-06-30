
// //finding the largest
// let arr = [10, 3, 7, 2, 9, 5]
//  let largest = arr[0];
 
// for (let i = 1; i < arr.length; i++) {  // here using i=1 becasue we have assume the first element is the largest 
//     if (arr[i] > largest ) { 
//         largest = arr[i]; }
// } 
// console.log(largest);

// //Reserse an Arry
// let arr1 = [1, 2, 3, 4]
// let reserveArrsy = [];
// for (let i = arr1.length - 1; i >= 0; i--) {
//     reserveArrsy.push(arr1[i]);
// }

// console.log(reserveArrsy)


// //reserve an array using reverse method
// let arr2 = [1, 2, 3, 4]
// let reserveArrsy1 = arr2.reverse();
// console.log(reserveArrsy1);

//reverse an arrry using O(n)

let givenArry = [10, 20, 30, 40, 50]
let left = 0
let right = givenArry.length-1

while (left < right) { 
    let temp = givenArry[left];
    givenArry[left] = givenArry[right];
    givenArry[right] = temp;
    left++;
    right--;
}
console.log(givenArry);

//Check if a string is palindrome with O(n) time complexity

function isPalindrome(str) { 
    str = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase(); //here we are using regex to remove all non-alphanumeric characters from the string 
    let left = 0;
    let right = str.length - 1;
    while (left < right) { 
        if (str[left] !== str[right]) { 
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log(isPalindrome('madam'))
console.log(isPalindrome('hello'))
console.log(isPalindrome('A man, a plan, a canal, Panama'))
// amanaplanacanalpanama
//Why do we use left < right and not <= ?
// We use left < right because when left equals right, it means we are at the middle of the string, and a single character in the middle doesn't affect the palindrome property.


//Longest Substring Without Repeating Characters
function longestSubstring(s) {
    s = s.toLowerCase().replace(/[^A-Za-z0-9]/g, ''); // Remove non-alphanumeric characters
    let set = new Set();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        // if duplicate → shrink window
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }

        // add current char
        set.add(s[right]);

        // update max length
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}
console.log(longestSubstring("abcabcbb")); // Output: 3
console.log(longestSubstring("bbbbb"));    // Output: 1
console.log(longestSubstring("pwwkew"));   // Output: 3
console.log(longestSubstring("This is a Test String")); //6
      


//Longest Substring with At Most Two Distinct Characters
function longestSubstringTwoDistinct(s) {
    let map = new Map();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        // add current char
        map.set(s[right], (map.get(s[right]) || 0) + 1);

        // shrink window if more than 2 distinct chars
        while (map.size > 2) //here 2 is the number of distinct characters allowed in the substring. If the size of the map exceeds 2, it means we have more than 2 distinct characters in the current window, and we need to shrink the window from the left until we have at most 2 distinct characters again.
        {
            map.set(s[left], map.get(s[left]) - 1);

            if (map.get(s[left]) === 0) {
                map.delete(s[left]);
            }

            left++;
        }

        // update max length
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}
console.log(longestSubstringTwoDistinct("eceba")); // Output: 3
console.log(longestSubstringTwoDistinct("ccaabbb")); // Output: 5

//Longest substring with at most K distinct characters
function longestSubstringKDistinct(s, k) {
    let map = new Map();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        map.set(s[right], (map.get(s[right]) || 0) + 1);

        while (map.size > k) {
            map.set(s[left], map.get(s[left]) - 1);

            if (map.get(s[left]) === 0) {
                map.delete(s[left]);
            }

            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}
console.log(longestSubstringKDistinct("eceba", 2)); // Output: 3
console.log(longestSubstringKDistinct("aa", 1));// Output: 2
console.log(longestSubstringKDistinct("abcadcacacaca", 3)); // Output: 11