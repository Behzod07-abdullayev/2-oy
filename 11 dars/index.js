// 1-masala 

// function dub (nums) {
// let result = []
// let underscores = []
// for (let i = 0; i < nums.length; i++) {
// if(!result.includes(nums[i])){
//     result.push(nums[i])
// } 
// else {
//     underscores.push("_")
// }
// result.sort((a, b) => (a - b))

// }
// return result.concat(underscores)
// } 
// console.log(dub([0, 0, 1, 1, 1, 2, 4, 4, 2]));



// 2-masala 

// function same(haystack, needle) {
// for (let i = 0; i < needle.length; i++) {
// if(!haystack.includes(needle[i])) {
//     return -1
// }
// }
// return 0
// }
// console.log(same("knob","now"));




// 3-masala 

// function strlength (str) {
// let arr = str.split(" ")
// return arr.length
// }
// console.log(strlength("what is going on bro"));



// 4-masala 

// function triming (str) {
//     let result = ""
// for (let i = 0; i < str.length; i++) {
// if(str[i] !== " ") {
// result += str[i]
// }
// }
// return result
// }
// console.log(triming("what is you purpose"));



// 5-masala 

// function mysplicv(arr, start = 0, end = arr.length) {
//     let result = []
//     if (start < 0) {
//         start = arr.length + start
//     }
//     if (end < 0) {
//         end = arr.length + end
//     }
//     if (start < 0) {
//         start = 0
//     }
//     if (end > arr.length) {
//         end = arr.length
//     }
//     if (end < start) {
//         end = start
//     }
//     for (let i = start; i < end; i++) {
//         result.push(arr[i])
//     }
//     return result
// }
// console.log(mysplicv([1, 2, 3, 4, 5, 6, 7, 8, 9], 1, -1));



// 6-masala 

// function mysplice (arr, start, end) {
// let result = ""
// for (let i = 0; i < arr.length; i++) {

// if(i >= start && i < end) continue 
// result += arr[i]

// }
// return result
// }
// console.log(mysplice("hey bro how are you", 1, 4));



// 7-masala

// function num(arr) {
//     let number = 0
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] > number) {
//     return 1 === 1
// }
// }
// return false
// }
// console.log(num([0, -1, -3, -6,]));



// 8-masala 

// function plural(arr) {
// let dub = []
// let notdub = []
// for (let i = 0; i < arr.length; i++) {
// let word = arr[i]
// let count = 0
// for (let m = 0; m < arr.length; m++) {
// if( word == arr[m]) {
//     count++
// }
// }
// if (count > 1) {
//     if(!dub.includes(word + "s")){
//         dub.push(word + "s")
//     }
// } else {
//     notdub.push(word)
// }
// }
// return dub.concat(notdub)
// }
//  console.log(plural(["cow", "table", "dog", "dog", "table",]));



// 9-masala 

// function num(arr) {
// let dub = []
// let notdub = []
// for (let i = 0; i < arr.length; i++) {
//     let count = 0
// for (let m = 0; m < arr.length; m++) {
// if (arr[i] == arr[m]) {
//     count++
// }
// }
// if(count > 1) {
//     dub.push(arr[i])
// }else {
//     notdub.push(arr[i])
// }
// }
// return notdub
// }
// console.log(num([2, 1, 6, 2, 5, 8, 8, 1]));



// 10-masala 

// function lost(arr1, arr2) {
//     let result = []
// for (let i = 0; i < arr1.length; i++) {
// if (!arr2.includes(arr1[i])){
//     result.push(arr1[i])
// }
// }
//     return result
// }
// console.log(lost(["jane", "is", "pretty", "ugly", "right?"], ["jane", "pretty", "ugly"]));



// 1-masala (leetcode) 
// https://leetcode.com/problems/add-digits/ 

// function addDigits(num) {
// while (num >= 10) {
//     let sum = 0
//     while (num > 0) {
//         sum += num % 10
//         num = Math.floor(num / 10)
//     }
//     num = sum
// }
// return num
// }
// console.log(addDigits(9872));



// 2-masala (leetcode) 
// https://leetcode.com/problems/power-of-two/ 

// function isPowerOfTwo (n) {
// if ( n < 1) return false
// while (n > 1) {
//     if (n % 2 !== 0) return false
//     n /= 2
// }
// return true
// }
// console.log(isPowerOfTwo(3));



// 3-masala
// https://leetcode.com/problems/ugly-number/ 

// function isUgly (n) {
// if ( n <= 0) return false
// while (n % 2 === 0) {
//     n /= 2
// }
// while (n % 3 === 0) {
//     n /= 3
// }
// while (n % 5 === 0) {
//     n /= 5
// }
// return n === 1
// }
// console.log(isUgly(15));



// 4-masala 
// https://leetcode.com/problems/missing-number/ 

// function missingNumber(nums) {
//     let n = nums.length
// let sum = 0
// let sum1 = n * (n + 1) / 2
// for (let i = 0; i < nums.length; i++) {
// sum += nums[i] 
// }

// return sum1 - sum
// }
// console.log(missingNumber([1, 3, 5, 4, 0]));



// 5-masala 
// https://leetcode.com/problems/fizz-buzz/ 

// function fizzBuzz(n) {
//   let result = []
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       result.push("FizzBuzz")
//     } else if (i % 3 === 0) {
//       result.push("Fizz")
//     } else if (i % 5 === 0) {
//       result.push("Buzz")
//     } else {
//       result.push(String(i))
//     }
//   }
//   return result
// }
// console.log(fizzBuzz(15))
