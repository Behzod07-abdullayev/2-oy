// 1-masala 

// function num(arr) {
// let result =[]
// for (let i = 0; i < arr.length; i++) {
// }
// result.push(arr[1],
//     arr[2],
//     arr[0]
// )
// return result
// } 
// console.log(num([7, 13, 8,]));



// 2-masala 

// function num(a, b) {
// let sum = a + b
// let arr =[]
// arr.push(a, b, sum)
// return arr
// }
// console.log(num(8, 9));



// 3-masala 

// function num (arr) {
// let result = []
// for (let i = 0; i < arr.length ; i++) {
// result.push(arr[i] + 1)

// }
// return result
// }
// console.log(num([8, 12, 4, 7]));



// 4-masala 

// function other (a, b) {
//     let result = []
// for (let i = 0 ; i < b; i++) {
//   result.push(a[i])
// }
// return result
// }
// console.log(other("hello", 2) );



// 5-masala 

// function other (arr) {
//     let result = "there is no 7 in the array"
// for (let i = 0; i < arr.length; i++) {
// if ( arr[i] === 7) {
//  return "boom"
// } 
// }
// return result
// }
// console.log(other([56, 45, 6, 7]));



// 6-masala 

// function searchnum (arr) {
//     let result = []
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] < Infinity && arr[i] != 0) {
//     result.push(arr[i])
// }
// }
// return result
// }
// console.log(searchnum([7, 24, 0, 52, "hello", "",]));



// 7-masala 

// function same(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[0] !== arr[i]) {
//             return false;
//         }
//     }
//     return true;
// }

// console.log(same(["g", "g", "g", "g"]));



// 8-masala 

// function a(arr) {
//     let result = []
// for (let i = 0; i < arr.length; i++) {
//  result.push(arr[i].length)
// }
// return result
// }
// console.log(a(["dog", "elephant", "length" ]));



// 9-masala 

// function str(a) {
//     let result = []
//     for (let i = 0; i < a.length; i++) {
// if (a[i].match(/\d+/g)=== null ) {
//     result.push(a[i])
// }
//     }
//     return result
// }
// console.log(str(["salom" ,"ho112w", "ar2", "you" ]));



// 10-masala 

// function sort(arr) {
// for (let i =0 ; i < arr.length; i++) {
// for (let m = 0; m < arr.length; m++) {
// if (arr[m] < arr[m + 1]) {
//     let temp = arr[m]
//     arr[m] = arr [m + 1]
//     arr[m + 1] = temp
// }
// }
// }
// return arr
// }
// console.log(sort([73, 17, 108, 72, 263, 27]));



// 10-masala (2-usul) 

// function kamayish (arr) {
//     return arr
// }
// console.log(kamayish([32, 665, 23, 112, 47, 81].sort((a, b) => b - a)));



// 1-qoshimcha (oson) 

// function num (arr) {
// let sum = 0
// for (let i = 0; i < arr.length; i++) {
// sum += arr[i]
// }
// return sum
// }
// console.log(num([12, 34, 53, 56, 23, 18]));



// 2-qoshimcha (oson) 

// function bignum (arr) {
// let result = 0
// for (let i = 0; i < arr.length; i++) {
// if (arr[i] > result) {
// result = arr[i]
// }
// }
// return result
// }
// console.log(bignum([24, 543, 64, 242, 786, 12]));



// 3-qoshimcha (oson) 

// function even(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
// if (arr[i] % 2 == 0) {
//     result.push(arr[i])
// }
//     }
//     return result
// }
// console.log(even([23, 43, 12, 4, 8, 86, 42]));



// 4-qoshimcha (oson) 

// function even(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
// if (arr[i] % 2 == 1) {
//     result.push(arr[i])
// }
//     }
//     return result
// }
// console.log(even([23, 43, 12, 4, 8, 86, 42]));



// 5-qoshimcha (oson) 

// function sort(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         for (let m = 0; m < arr.length; m++) {
//             if (arr[m] > arr[m + 1]) {
//                 let temp = arr[m]
//                 arr[m] = arr[m + 1]
//                 arr[m + 1] = temp
//             }
//         }
//     }
//     return arr
// }
// console.log(sort([243, 44, 654, 12, 245]));



// 5-qoshimcha (oson) (2-usul) 

// function sort(arr) {
//     return arr
// }
// console.log(sort([23, 56, 675, 23, 24, 85].sort((a, b) => a - b)));


// 6-qoshimcha (oson) 

// function sort(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         for (let m = 0; m < arr.length; m++) {
//             if (arr[m] < arr[m + 1]) {
//                 let temp = arr[m]
//                 arr[m] = arr[m + 1]
//                 arr[m + 1] = temp
//             }
//         }
//     }
//     return arr
// }
// console.log(sort([12, 34, 35, 67, 24, 643]));



// 6-qoshimcha (oson) (2-usul) 


// function sort(arr) {
//     return arr
// }
// console.log(sort([53, 65, 12, 13, 8, 73].sort((a, b) => b - a)));



// 7- qoshimcha (oson) 

// function lastone (arr) {
// let result = 0
//     for (let i = 0; i < arr.length; i++) {
//        result = arr[i] 
//     }
//     return result
// }
// console.log(lastone([53, 65, 12, 13, 8, 73, 64]));



// 9-masala (oson) 

// function m(arr) {
//     let smaller = []
//     let bigger = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0) {
//             bigger.push(arr[i])
//         }
//         if (arr[i] < 0) {
//             smaller.push(arr[i])
//         }
//     }
//     return {
//         "0 dan katta": bigger,
//         "0 dan kichik": smaller
//     }
// }
// console.log(m([-3, 7, 12, 13, 0, 73, -64]));



// 10-masala (oson) 

// function num(arr) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 1 == 0) {
//             result.push(arr[i])
//         }
//     }
//     return result
// }
// console.log(num([13, "me", "sal0m", 24, 34]));




// 1-qoshimcha (ortacha) 

// function avg (arr) {
// let average = 0
// for (let i = 0; i < arr.length; i++) {
// average += arr[i] / arr.length
// }
// return average
// }
// console.log(avg([52, 8, 13, 7]));



// 2-qoshimcha (ortacha) 

// function num (arr) {
// return arr.length
// }
// console.log(num([52, 8, 13, 7, 54]));



// 4-qoshimcha (ortacha) 

// function min(arr) {
//     let result = Infinity
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < result) {
//             result = arr[i]
//         }
//     }
//     return result
// }
// console.log(min([31, 64, 245, 798, 6, 14]));



// 4-qoshimcha (ortacha) (2-usul) 

// function min(arr) {

// return Math.min(...arr)
// }
// console.log(min([31, 64, 245, 798, 6, 14]));







