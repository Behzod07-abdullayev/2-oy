// 1-masala 

// function sameFirstLast (arr) {
// for (let i = 0; i < arr.length; i++) {
// }
// return arr[0] === arr[arr.length - 1]
// }
// console.log(sameFirstLast([13, 54, 16, 71, 13]));



// 2-masala 

// function countone (arr) {
//     let count = 0
//     let char = {
//         1 : "one",
//         2 : "two",
//         3 : "three",
//         4 : "four",
//         5 : "five",
//         6 : "six",
//         7 : "seven",
//         8 : "eight",
//         9 : "nine",
//         10 : "ten",
//         11 : "eleven", 
//         12 : "tweleve",
//         13 : "thirteen",
//         14 : " fourteen",
//         15 : "fiveteen",
//         16 : "sixteen", 
//         17 : "seventeen",
//         18 : "eighteen" ,
//         19 : "nineteen",
//         20 : "twenty"
//     }
// for (let i = 0; i <  arr.length; i++) {
// for (let m = 0; m < arr.length; m++) {
// if (arr[i][m] == 1 ) {
// count++
// }
// }
// }
// return char[count]
// }

// console.log(countone([[35 , 153 , 1,], [1, 84, 23, 1], [1], [2], [1], [26, 18, 1, 54, 1]]));



// 3-masala 

// function checking (arr) {
//     for (let i = 0; i < arr.length; i++) {
// if (arr[i] !== arr[0]) {
//     return false
// }
//  }
//  return true
// }
// console.log(checking([false, false, false, false]));



// 4-masala 

// function bignum(arr) {
//         let char = {
//         0 : "zero",
//         1 : "one",
//         2 : "two",
//         3 : "three",
//         4 : "four",
//         5 : "five",
//         6 : "six",
//         7 : "seven",
//         8 : "eight",
//         9 : "nine",
//     }
// let biggest = 0
// let big = []

// for (let i = 0; i < arr.length; i++) {
// if ( arr[i] > biggest){
//     biggest = arr[i]
// }
// }
// let digits =biggest.toString()
// for (let m = 0; m < digits.length; m++) {
//     big.push(digits[m])
// big.push(char[digits[m]])
// }
// let uzunlik = big.length
// let type = typeof(digits)
// return {
//     biggest,
//     big,
//     uzunlik,
//     type
// }
// }
// console.log(bignum([12, 65, 64, 34]));



// 5-masala 

// function removedub(arr){
//     let result =[]
// for (let i = 0; i < arr.length; i++) {
// if(!result.includes(arr[i])){
//     result[result.length] = arr[i]
// }
// }
// return result
// }
// console.log(removedub(["cat", "dog", "dog", "dog"]));



// 6-masala 

// function sum(arr) {
//     let getsum = 0
//     let newarr = []
// for (let i = 0; i <  arr.length; i++) {
// for (let m = 0; m < arr.length; m++) {
// if (arr[i][m] > 0 || arr[i][m] < 0 ) {
// newarr.push(arr[i][m])
// getsum += arr[i][m]
// }
// }
// } 
// return {
//     sum : getsum
// }
// }

// console.log(sum([[35 , 13 , 1,], [1, 84, 23, 1], [1], [2], [1], [26, 18, 1, 54, 1]]));



// 7-masala 

// function uniqueSort(arr) {
//     let result = []
// for (let i = 0; i < arr.length; i++) {
// if ( !result.includes(arr[i])) {
//     result.push(arr[i])
// }
// }
// return result.sort( (a, b) => (a - b))
// }
// console.log( uniqueSort ([32, 45, 1, 1, 7, 8, 9]));



// 8-masala 

// function smartReverse (word, str) {
// let result = {}
// let word2 = word.split(" ")
// for (const a of word2) {
//     if (a.includes(str)) {
//         let reverseed = ""
//         for (let i = a.length - 1; i >= 0; i--) {
// reverseed += a[i]
//         }
//         result [a] = reverseed
//     }
// }
// return result
// }
// console.log(smartReverse("do you know why the world is like a ball", "w"));


// 9-masala 

// function bigNum(arr) {
// let biggest = 0
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] > biggest) {
//  biggest = arr[i]
// }
// }
// return biggest
// }
// console.log(bigNum([4, 46, 1, 122, 98]));



// 1-amaliy 

// function str (arr) {
// let obj = {}
// for (const word of arr) {
//     if (obj[word]) {
//         obj[word]++
//     } else {
//         obj[word] = 1
//     }
// }
// return obj
// }
// console.log(str(["a", "b", "b", "a", true, true, false]));



// 2-amaliy

// function firstlastcase (arr) {
//     let last =[]

//     for (let i = 0; i < arr.length; i++) {
//     }
// return arr[0] === 6 || arr[arr.length - 1] === 6
// }
// console.log(firstlastcase([ 6, 21, 6, 17, 3, ]));



// 3-amaliy 

// function midthree (arr) {
//     let char = {
//         0 : "zero",
//         1 : "one",
//         2 : "two",
//         3 : "three",
//         4 : "four",
//         5 : "five",
//         6 : "six",
//         7 : "seven",
//         8 : "eight",
//         9 : "nine",
//     }
// if (arr.length % 2 == 0) {
//     arr.push(1)
// }
// const middle = Math.floor(arr.length / 2)
// const mid3 = arr.slice(middle - 1, middle + 2)
// return mid3.map((item) => char[item])
// }
// console.log(midthree ([4, 4, 1, 8, 7, 2, 5]));



// 4-amaliy 

// function str ( soz ) {
//     let result2 = ""
// let word = soz.split(" ")
// let result = []
// for (let i = word.length - 1; i >= 0 ; i--) {
// result.push(word[i] + " ")
// }
// for (let m = 0; m < result.length; m++) {

// result2 += result[m]
// }
// return result2
// }
// console.log(str ("what is your name"));




// 1-masala (lettcode) 
// https://leetcode.com/problems/remove-element/

// function removeElement (nums, val) {   
// let k = 0
// for ( let i = 0 ; i < nums.length; i++ ) {
//     if (nums[i] !== val) {
//         nums[k] = nums[i]
//         k++
//     }
// }
// return k
// };




// 2-masala (leetcode)
// https://leetcode.com/problems/remove-duplicates-from-sorted-array/ 

// function removeDuplicates(nums) {
//   let k = 1;
//   for (let i = 1; i < nums.length; i++) {
//     if (nums[i] !== nums[i - 1]) {
//       nums[k] = nums[i];
//       k++;
//     }
//   }
//   return k;
// }



// 3-masala (leetcode) 
// https://leetcode.com/problems/length-of-last-word/ 

// function lengthOfLastWord(s) {
//     let i = s.length - 1
//     while (i >= 0 && s[i] === ' ') {
//         i--
//     }
//     let end = i
//     while (i >= 0 && s[i] !== ' ') {
//         i--
//     }
//     return end - i
// }
// console.log(lengthOfLastWord("Hello World"));



// 4-masala 
// https://leetcode.com/problems/remove-duplicates-from-sorted-list/ 

// function deleteDuplicates(head) {
//   let ochirish = head;
//   while (ochirish && ochirish.next) {
//     if (ochirish.val === ochirish.next.val) {
//       ochirish.next = ochirish.next.next
//     } else {
//       ochirish = ochirish.next
//     }
//   }

//   return head
// }
// let head = arrayToList([1, 1, 2, 3, 3, 4]);