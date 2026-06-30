let fName = "Sai ";
let lName = "Krishna";
let fullName = fName + lName;
console.log(fName.length); //4 because of space
//subtring
console.log(fName.substring(0, 3)); //Sai
console.log(fName.substring(1, 4)); //ai
console.log(fName.indexOf("a")) //1
console.log(fName[1]) //a
let splitName = fullName.split(" ") //["Sai", "Krishna"]
fullName.split("") //["S", "a", "i", " ", "K", "r", "i", "s", "h", "n", "a"]
console.log(splitName[1]) //Krishna
console.log(splitName[0]) //Sai
    // trimming a string

let str = "   Hello World!   ";
console.log(str.trim()); // "Hello World!"  leading and trailing spaces are removed
console.log(str.trimStart()); // "Hello World!   " leading spaces are removed but trailing spaces remain
console.log(str.trimEnd()); // "   Hello World!" trailing spaces are removed but leading spaces remain
console.log(str.trim().length) // 12 because of leading and trailing spaces are removed

//converting to string to number
let numStr = "123.5";
let numberStr2 = "125";
let num = Number(numStr);
let num1 = Number(numberStr2);
console.log(num); // 123.5
console.log(typeof num); // "number"
let diff = console.log(num1 - num); //2
let diff1 = parseInt(numberStr2) - parseInt(numStr); //2
let diff2 = parseFloat(numberStr2) - parseFloat(numStr); //1.5


//converting number to string
let num2 = 456;
console.log(num2.toString()); // "456" // toString() method converts a number to a string
let numStr2 = String(num2);
console.log(numStr2); // "456"
console.log(typeof numStr2); // "string"

// how many time a character is repeated in a string
let str1 = "hello world";
let charToCount = "o";
let count = 0;
for (let i = 0; i < str1.length; i++) {
    if (str1[i] === charToCount) {
        count++;
    }
}
console.log(count); // 2
//how many similar words are present in a string
let givenStr = "The quick brown fox jumps over the lazy dog. The dog was not happy.";
let wordToCount = "the";
let wordCount = 0;
let words = givenStr.toLowerCase().split(" ");
for (let i = 0; i < words.length; i++) {
    if (words[i] === wordToCount) {
        wordCount++;
    }
}
console.log(wordCount); // 3

//find if a string is palindrome or not
function isPalindrome(str) {
    // The replace() method is used to replace some characters with other characters in a string.
    // The regular expression /[^A-Za-z0-9]/g is used to match any character that is not a letter (A-Z or a-z) nor a digit (0-9).
    // The 'g' flag at the end of the regular expression makes the replacement global, meaning that all occurrences in the string are replaced, not just the first one.
    // The toLowerCase() method is used to convert the string to lowercase, so that the palindrome check is case-insensitive.
    let cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reversedStr;
}
console.log(isPalindrome("A man, a plan, a canal, Panama")); // true
console.log(isPalindrome("Hello")); // false

//write above code using a for loop
// syntax  for regex is const regex = /pattern/flags;
function isPalindromeUsingLoop(str) {
    let cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let reversedStr = '';
    for (let i = cleanedStr.length - 1; i >= 0; i--) {
        reversedStr += cleanedStr[i];
    }
    return cleanedStr === reversedStr;
}
console.log(isPalindromeUsingLoop("A man, a plan, a canal, Panama")); // true
console.log(isPalindromeUsingLoop("Hello")); // false

//find if a string is anagram or not
function areAnagrams(str1, str2) {
    let cleanedStr1 = str1.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let cleanedStr2 = str2.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let sortedStr1 = cleanedStr1.split('').sort().join('');
    let sortedStr2 = cleanedStr2.split('').sort().join('');
    return sortedStr1 === sortedStr2;
}
console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("hello", "world")); // false

//teach me some interview questions on strings
//1. Reverse a string
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("Hello")); // "olleH"

//2. Check if a string is a palindrome
function isPalindrome(str) {
    let cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    let reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reversedStr;
}
console.log(isPalindrome("A man, a plan, a canal, Panama")); // true
console.log(isPalindrome("Hello")); // false

//3. Count the number of vowels in a string
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.indexOf(str[i]) !== -1) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("Hello")); // 2
console.log(countVowels("JavaScript")); // 4 

//4. Find the longest word in a string
function findLongestWord(str) {
    let words = str.split(" ");
    let longestWord = "";
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }
    return longestWord;
}
console.log(findLongestWord("Hello world")); // "world"
console.log(findLongestWord("JavaScript is a programming language")); // "programming"      

//5. Check if a string is a pangram
function isPangram(str) {
    let alphabet = "abcdefghijklmnopqrstuvwxyz";
    for (let i = 0; i < alphabet.length; i++) {
        if (str.toLowerCase().indexOf(alphabet[i]) === -1) {
            return false;
        }
    }
    return true;
}
console.log(isPangram("The quick brown fox jumps over the lazy dog")); // true
console.log(isPangram("Hello world")); // false    

//more questions on strings for sr.SDET interview
//6. Remove duplicates from a string
function removeDuplicates(str) {
    let uniqueChars = "";
    for (let i = 0; i < str.length; i++) {
        if (uniqueChars.indexOf(str[i]) === -1) { 
            uniqueChars += str[i]; //if the character is not already in uniqueChars, it is added to uniqueChars. This way, only unique characters are kept in the final result.
        }
    }
    return uniqueChars;
}
console.log(removeDuplicates("hello")); // "helo"
console.log(removeDuplicates("JavaScript")); // "JavScript"

//7. Check if two strings are rotations of each other
function areRotations(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let combinedStr = str1 + str1;
    return combinedStr.indexOf(str2) !== -1;
}
console.log(areRotations("hello", "lohel")); // true
console.log(areRotations("hello", "world")); // false

//8. Count the number of occurrences of a substring in a string
function countOccurrences(str, substring) {
    let count = 0;
    let index = str.indexOf(substring);
    while (index !== -1) {
        count++;
        index = str.indexOf(substring, index + substring.length);
    }
    return count;
}
console.log(countOccurrences("hello world, hello", "hello")); // 2
console.log(countOccurrences("JavaScript is great, JavaScript is fun", "JavaScript")); // 2

//9. Check if a string contains only digits
function isNumeric(str) {
    return /^\d+$/.test(str);
}
console.log(isNumeric("12345")); // true
console.log(isNumeric("123a5")); // false

//10. Convert a string to title case
function toTitleCase(str) {
    let words = str.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].substring(1).toLowerCase();
    }
    return words.join(" ");
}
console.log(toTitleCase("hello world")); // "Hello World"
console.log(toTitleCase("javaScript is great")); // "JavaScript Is Great"   

//find the second smallest number in the given string

let str2 = "claude2403edualc";
let digits = [];

for (let char of str2) {
  if (!isNaN(char) && char !== ' ') {
    let num = Number(char);
    if (!digits.includes(num)) {
      digits.push(num);
    }
  }
}
console.log (digits);
digits.sort((a, b) => a - b);
console.log(digits.length >= 2 ? digits[1] : "No second smallest");


//write a code to find the first non-repeating character in a string
function firstNonRepeatingCharacter(str) {
    let charCount = {};
    // find the count of each character and store it in an object
    for (let char of str) {
        if (charCount[char]) {
            charCount[char]++;
        } else {
            charCount[char] = 1;
        }
    }
    console.log(charCount); // { T: 1, h: 1, i: 2, s: 3, ' ': 4, a: 2, t: 1, e: 1, S: 1, r: 1, n: 1, g: 1 }
    // find the first non-repeating character
    for (let char of str) {
        if (charCount[char] === 1) {
            return char;
        }
    }
    return null; // Return null if there is no non-repeating character
}
console.log(firstNonRepeatingCharacter("This is a test String")); // "h"
