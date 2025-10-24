// 1-masala

// function triming(a) {
// a = a.trim().toUpperCase()
// let result = ""
// result += a[a.length - 1]
// for (let i = 0; i < a.length; i++) {
// result += a[i]
// }
// result += a[a.length - 1]
// return result
// }
// console.log(triming("      getmyname     "));

// 2-masala

// function sorting(arr1, arr2) {
//     let arr = []
//     for (let i = 0; i < arr1.length && arr2.length; i++) {
//         arr.push(arr1[i], arr2[i])
//     }
//     for (let m = 0; m < arr.length; m++) {
//         for (let j = 0; j < arr.length; j++) {
//             if (arr[j] > arr[j + 1]) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//             }
//         }
//     }
//     return arr
// }
// console.log(sorting([12, 31, 43, 32, 6,], [11, 8, 23, 67, 41]));

// 3-masala

// function num(arr) {
// let result = 0
// result += arr
// return result.length - 1
// }
// console.log(num([4243542]));

// 4-masala

// function num (arr) {
// let result = 0
// while (arr > 0 ) {
//     result += arr
//     arr--
// }
// return result
// }
// console.log(num(10));

// 5-masala

// function matchhouse(num) {
// let result = 0
// result += num * 6 - (num - 1)
// return result
// }

// console.log(matchhouse(15));

// 6-masala

// function toarr () {
//     let newarr = []
//     let obj = {
//         son : 452,
//         raqam : 7,
//         yosh : 18
//     }
//     for (const key in obj) {
// newarr.push([key, obj[key]])
//     }
//     return newarr
// }
// console.log(toarr());

// 7-masala

// function num (arr) {
// let newarr = []
// for (let i = 0; i < arr.length; i++) {
// for (let m = 0; m < arr[i].length; m++) {
// newarr.push(arr[i][m])
// }
// }
// return newarr
// }
// console.log(num ([[4242, 12],[4342, 24, 12,], [22, 11, 31], [89, 9]]));

// 8-masala

// function str (num) {
// let num1 = Number(num)
// return num1
// }
// console.log(str ("00032.13023000000"));

// 9-masala

// function commonnum (a, b) {
// let newarr = []

//     for (let i = 0; i < a.length; i++) {
// for (let m = 0; m < b.length; m++) {
// if (a[i] == b[m]) {
//     newarr.push(a[i])
// }
// }
//     }
// return newarr
// }
// console.log(commonnum([12, 32, 42, 23, 46, 87], [13, 43, 23, 17, 87, 32]));

// 10-masala

// function encrypt(word) {
//     let result = ""
//     let char = {
//         "a": "!",
//         "e": "@",
//         "i": "%",
//         "o": "^",
//         "u": "&",
//         "h": "(",
//         "m": ")",
//         "b": "-",
//         "l": "[",
//         "N": ">"
//     }
//     for (let i = 0; i < word.length; i++) {
//         result += char[word[i]] || word[i]
//     }
//     return result
// }
// console.log(encrypt("salom"));

// // pastda shuni deshifr funksiyasi

// function deshifr(word) {
//     let result = ""
//     let char = {
//         "!": "a",
//         "@": "e",
//         "%": "i",
//         "^": "o",
//         "&": "u",
//         "(": "h",
//         ")": "m",
//         "-": "b",
//         "[": "l",
//         ">": "N"
//     }
//     for (let i = 0; i < word.length; i++) {
//         result += char[word[i]] || word[i]
//     }
//     return result
// }
// console.log(deshifr("s![^)"));

// 1-masala (leetcode)
// https://leetcode.com/problems/max-consecutive-ones/

// function findMaxConsecutiveOnes(nums) {
// let engkatta = 0
// let hozirgi = 0
// for (let i = 0; i < nums.length; i++) {
//     if (nums[i] == 1) {

//         hozirgi++
//     }else {
// engkatta = Math.max(engkatta, hozirgi)
// hozirgi = 0
//     }
// }
// engkatta = Math.max(engkatta, hozirgi)
// return engkatta
// }
// console.log(findMaxConsecutiveOnes([1, 1, 1, 0, 1, 1, 1, 1, 0, 1]));

// 2-masala
// https://leetcode.com/problems/build-array-from-permutation/

// function buildArray(nums) {
//     let ans = []
//     for (let i = 0; i < nums.length; i++) {
// ans[i]= nums[nums[i]]
//     }
//     return ans
// };
// console.log(buildArray([0, 2, 1, 5, 3, 4]));

// 3-masala
// https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/

// function mostWordsFound (sentences) {
//     let maxCount = 0
//     for (let sentence of sentences) {
//         let words = sentence.split(" ")
//         let count = words.length
//         if (count > maxCount) {
//             maxCount = count
//         }
//     }
//     return maxCount
// }
// console.log(mostWordsFound(["alice and bob love leetcode ","i think so too","this is great thanks very much"]));

// 4-masala
// https://leetcode.com/problems/majority-element/

// function majorityElement(nums) {
//     let count = {}
//     for (let num of nums) {
//         count[num] = (count[num] || 0) + 1
//         if (count[num] > nums.length / 2) {
//             return num
//         }
//     }
// }
// console.log(majorityElement([2, 2, 1, 1, 1, 2, 2]));

// 5-masala
// https://leetcode.com/problems/contains-duplicate/

// function containsDuplicate(nums) {
//   nums.sort((a, b) => a - b);
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] === nums[i + 1]) {
//       return true;
//     }
//   }
//   return false;
// }
// console.log(containsDuplicate([0, 2, 3, 1]));
