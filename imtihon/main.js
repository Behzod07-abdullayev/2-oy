// 1-masala

// function countBy(a, b) {
//   let result = [];
//   let increasing = a * b;
//   for (let i = a; i <= increasing; i++) {
//     if (i % a == 0) {
//       result.push(i);
//     }
//   }
//   return result;
// }
// console.log(countBy(7, 16 ));



// 2-masala

// function myFunc(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }
// console.log(myFunc([12, 32, 11, 8, 3, 18, 21]));



// 3-masala

// function getSum(arr) {
//   let sum = 0;
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let m = 0; m < arr[i].length; m++) {
//       result.push(arr[i][m]);
//     }
//   }
//   for (let j = 0; j < result.length; j++) {
//     sum += result[j];
//   }
//   return sum;
// }
// console.log(
//   getSum([
//     [0, 1, 1, 3],
//     [1, 2, 5, 2],
//     [2, 3],
//   ])
// );



// 4-masala

// function biggest(arr) {
//   let num = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > num) {
//       num = arr[i];
//     }
//   }
//   return num;
// }
// console.log(biggest([11, 8, 361, 134, 18, 21, 132]));



// 4-masala (2-usul)

// function biggest(arr) {
//   return Math.max(...arr);
// }
// console.log(biggest([11, 8, 361, 234, 18, 21, 132]));



// 5-masala

// let numbers = function (arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 3 === 0 || arr[i] % 5 === 0) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// };
// console.log(numbers([3, 8, 12, 15, 36, 45, 2, 0, 7]));



// 6-masala

// function upperCasing(arr) {
// let result = []
// for (let i = 0; i < arr.length; i++) {
// result.push(arr[i].toUpperCase())
// }
// return result
// }
// console.log(upperCasing(["salom", "hammaga", "nima", "gaplar"]));
