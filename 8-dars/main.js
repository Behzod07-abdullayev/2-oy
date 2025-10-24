// 1-masala 

// function str(text, times) {
//     let result = ""
//     if (typeof text == "string") {
//         for (let i = 0; i < times; i++) {
//             result = result + text
//         }
//     }
//     return result
// }
// console.log(str("hello", 3));



// 2- masala

// function diagnal(num) {
//     let result = ""
//     for (let i = 0; i < num; i++) {
//         for (let m = 0; m < num; m++) {
//             if (i === 0 || i === num - 1 || m === 0 || m === num - 1 || m + i >= num - 1) {
//                 result += " *"
//             } else {
//                 result += "  "
//             }
//         }
//         result += "\n"
//     }
//     return result
// }
// console.log(diagnal(10));



// 3-masala

// function diognal ( num ) {
//     let result = ""
//     for (let i = 0; i < num; i++) {
// for (let m = 0; m < num; m++) {
// if (i === 0 || i === num - 1 || m === 0 || m === num - 1 || i + m <= num - 1) {
//     result += " *"
// } else {
//     result += "  "
// }
// }
// result += "\n"
//     }
//     return result
// }
// console.log(diognal(10));



// 4-masala

// function num (arr, k) {
// let result = []
// let m = 0
// for (let i = k + 1; i < arr.length; i++) {
// result[m] = arr[i]
// m++
// }
// return result
// }
// console.log(num([34, 24, 73, 11, 79, 10, 8], 2));



// 5-masala

// function m() {
//     let sum = 0
//     let obj = {
//         name: "usmon",
//         surname: "bobojonov",
//         age: 12,
//         datebirth: "1912",
//         money: 46,
//         year: 13,
//         year2: 119,
//         year3: "100"
//     }
//     for (const key in obj) {
//         if (typeof obj[key] === "number") {
//             sum += obj[key]
//         }
//     }
//     return sum
// }
// console.log(m());



// 6-masala

// function str(a) {
//     let result = []
//     let word = ""
//     for (let i = 0; i < a.length; i++) {
//         if (a[i] !== " ") {
//             word += a[i]
//         } else {
//             if (word.length > 0) {
//                 result[result.length] = word
//                 word = ""
//             }
//         }
//     }
//     if (word.length > 0) {
//         result[result.length] = word
//     }
//     return result
// }
// console.log(str("my full name is abdullayev behzod"));



// 7-masala

// function num (n) {
//  if ( n < 1) {
//     return false
//  }
//  while ( n % 4 == 0  ) {
// n = n / 4
// }
//   return  n === 1
// }
// console.log(num (16));



// 8-masala

// function reverse(arr) {
//     let result = []
//     for (let i = arr.length - 1; i >= 0; i--) {
//         result[result.length] = arr[i]
//     }
//     return result
// }
// console.log(reverse(["h", "e", "l", "l", "o"]));



// 9-masala

// function reverseVowels(text) {
//     const vowelsArray = text.match(/[aeiouAEIOU]/g)
//     if (vowelsArray === null) {
//         return text
//     }
//     vowelsArray.reverse()
//     let index = 0
//     const newText = text.replace(/[aeiouAEIOU]/g, function () {
//         const currentVowel = vowelsArray[index]
//         index = index + 1;
//         return currentVowel
//     })
//     return newText
// }
// console.log(reverseVowels("time"))



// 10-masala

// function xat(num) {
//     let result = ""
//     for (let i = 0; i < num; i++) {
// for (let k = 0; k < num; k++) {
// if (i === 0 || i === num - 1 || k === 0 || k === num - 1 ){
//     result += " *"
// }else if ( num / 2 >= i + 1 &&( i === k || i + k === num - 1) ){
//  result += " *"
// }else result += "  "
// }
// result += "\n"
//     }
//     return result
// }
// console.log(xat(10));










// 1-masala 
// https://leetcode.com/problems/two-sum/
 

// function twoSum(nums, target) {
//     for (let i = 0; i < nums.length; i++) {
//         for (let m = i + 1 ; m < nums.length; m++) {
//             if (nums[i] + nums[m] === target) {
//                 return [i, m]
//             }
//         }
//     }
// }
// console.log(twoSum([2, 7, 11, 18], 9));





// 2-masala 
// https://leetcode.com/problems/palindrome-number/

// function isPalindrome(x) {
//     let y = ""
//     for (let i = x.toString().length - 1; i >= 0; i--) {
//         y += x.toString()[i]
//     }
//     return x == y
// }
// console.log(isPalindrome(42));




// 3-masala 
// https://leetcode.com/problems/roman-to-integer/

// function romanToInt(y) {
//     let values = {
//         I: 1,
//         V: 5,
//         X: 10,
//         L: 50,
//         C: 100,
//         D: 500,
//         M: 1000
//     }
//     let total = 0
//     for (let i = 0; i < y.length; i++) {
// let current = values[y[i]]
// let next = values[y[i + 1]]
// if (next & current < y) {
//     total -= current
// }else {
//     total += current
// }
//     }
//     return total
// }
// console.log(romanToInt("XX"));



// 4-masala 
// https://leetcode.com/problems/plus-one/

// function plusOne(digits) {
//     for (let i = digits.length - 1; i >= 0; i--) {
//         if (digits[i] < 9) { 
//             digits[i] += 1
//             return digits
//         }
//         digits[i] = 0
//     }
//     digits.unshift(1)
//     return digits
// }
// console.log(plusOne([3,3,1,4]));



// 5-masala
// https://leetcode.com/problems/single-number/

// function singleNumber(nums) {
//     let count = {}
//     for (let i = 0; i < nums.length; i++) {
//         let num = nums[i]
//         if (count[num] === undefined) {
//             count[num] = 1
//         } else {
//             count[num] += 1
//         }
//     }
//     for (let key in count) {
//         if (count[key] === 1) {
//             return Number(key);
//         }
//     }
// }
// console.log(singleNumber([-1]));  