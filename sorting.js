var words = bigStringArray = [
            "Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Honeydew", 
            "Kiwi", "Lemon", "Mango", "Nectarine", "Orange", "Papaya", "Quince", "Raspberry", 
    "C#", "Ruby", "Go", "Swift", "Rust", "PHP", "HTML", "CSS", "SQL", "Database"]
            //   "Strawberry", "Tangerine", "Ugli fruit", "Vanilla bean", "Watermelon", "Ximenia", 
            // "Yellow passion fruit", "Zucchini", "Microsoft", "Google", "Apple Inc", "Amazon", 
            // "Facebook", "Netflix", "Tesla", "Toyota", "Honda", "Ford", "Chevrolet", "BMW", 
            // "Mercedes-Benz", "Audi", "Volkswagen", "Hyundai", "Samsung", "LG", "Sony", "Dell", 
            // "HP", "Lenovo", "Intel", "AMD", "Nvidia", "Python", "Java", "C++", "JavaScript", 
            

//sort the array
let sortedWords = words.sort();
console.log(sortedWords);
console.log(sortedWords.reverse())

var numbers = [51, -2, 9, 1, 2, 51, 3, 4, 5, 6, 2, 7, 8, 9, 9, 10,];
/*************  ✨ Windsurf Command 🌟  *************/
//sort the array using the sort method
//The sort method sorts an array in place and returns the sorted array.
//It takes an optional compare function as an argument, which is used to determine the order of the elements in the sorted array.
//The compare function takes two arguments, a and b, which are elements in the array being sorted.
//The compare function should return a negative value if a is less than b, zero if a is equal to b, and a positive value if a is greater than b.
let sortedNumbers = numbers.sort((a, b) => a - b); //this will sort the array in ascending order, so the smallest number will be first and the largest number will be last.

console.log(sortedNumbers);

               