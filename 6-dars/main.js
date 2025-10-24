// 1-masala 

// function str (a) {
//     result = ""
//     let num1 = Number(a.match(/^\d+/))
//     let num2 = Number(a.match(/\d+$/))
// for (let i = 0; i < a.length; i++) {
//      if(isNaN(a[i])) {
//         result += a[i]
//     }
// }
//     if (num1 > num2) {
//         return "++" + result + "++"
//     } else {
//        return "--" + result + "--"
//     }
// }
// console.log(str("241javascript35"));



// 2-masala 

// function variable(a, b) {
//   let  first = "true"
//    let second = "false"
//     if ( a + b == 10 || a == 10 || b == 10) {
//         return first
//     } else {
//         return second
//     }
// }
// console.log(variable(1, 9));



// 3-masala 

// function str (a) {
//     let result = ""
// for (let i = 0; i < a.length; i++) {
//     result += a[i] + a[i]
// }
// return result
// }
// console.log(str("javascript"));



// 4-masala 

// function str (a) {
//     first = "true"
//     second = "false"
// let num = Number(a.match(/\d+/g))
// if ( num > 10 ) {
//     return first
// } else {
//     return second
// }
// }
// console.log(str("zip codes consist of 15 consecutive digits"));



// 5-masala

//  function aray() {
//   let  result =[]
//     let arr = [
//         {
//             upvotes : 13, downvotes : 8
//         },
//         {
//             upvotes : 123, downvotes : 3
//         },
//         {
//             upvotes : 13, downvotes : 13
//         },
//     ]
//     for (let i = 0; i < arr.length; i++) {
//         result.push(arr[i].upvotes - arr[i].downvotes)
//     }
//     return result
//  }
//  console.log(aray());



// 6-masala 

// function str (a) {
//     let result = ""
//     for (let i = 0; i < a.length; i++) {
//     }
//     result += a[0]+ a[1]
//     return result
// }
// console.log(str("hello"));



// 7-masala 

// function str(a) {
//     let result = [];
//     let word = "";

//     for (let i = 0; i < a.length; i++) {
//         if (a[i] === " ") {
//             if (word.length > 0) {
//                 result.push(word);
//                 word = "";
//             }
//         } else {
//             word += a[i];
//         }
//     }

//     if (word.length > 0) {
//         result.push(word);
//     }

//     return result;
// }

// console.log(str("solve programming problems in javascript or typescript"));




// 8-masala

// function num(a, b) {
//  let first = "true"
//  let second = "false"
//     if (a === b) {
//         return first
//     } else {
//         return second
//     }
// }
// console.log(num(2, "2"));



// 9-masala

// function num(a, b, c) {
//     let plus = a + b + c
//     let minus = a - b - c
//     let multiply = a * b * c
//     let divide = a / b / c
//     return {
//         plus,
//         minus,
//         multiply,
//         divide
//     }
// }
// console.log(num(15, 3, 5));



// 10-masala

// function factorial(a) {
//     if (a === 0 || a === 1){
//         return 1
//     }
//     return a * factorial(a - 1)
// }
// console.log(factorial(10));



// 1-qoshimcha (oson) 

// function str(a) {
// let result = ""
// for (let i = 0; i < a.length; i++) {
// if (a[i] !== a[i].toUpperCase()) {
// result += a[i]
// }
// }
// return result
// }
// console.log(str("MyNaMeIsbezod"));



// 2-qoshimcha (oson) 

// function num() {
//     let arr =[18, 25, 14, 16, 15, 17]
//     let square = []
//     for (let i = 0; i < arr.length; i++) {
//         square.push(Math.pow(arr[i], 2))    
//     }
//     return square
// }
// console.log(num());



// 3-qoshimcha (oson)

// function str(a) {
//     let arr = []
//     for (let i = 0; i < a.length; i++) {
//         if (a[i] !== " ") {
//             arr.push(a[i])
//         }
//     }
//     return arr
// }
// console.log(str("my name is behzod"));




// 4-qoshimcha (oson) 

// function num () {
//     let result = []
//     let arr = [21, 435, 43532, 56, 76, 3, 3]
//     for (let i = 0; i < arr.length; i++) {
// if (arr[i] % 2 == 1) {
// result.push(arr[i])
// }
//     }
//     return result
// } 
// console.log(num());



// 5-qoshimcha (oson) 

// function str (a) {
//     let reverse = ""
// for (let i = a.length - 1; i >= 0; i--) {
// if (a[i + 1]  == " " || i == a.length - 1) {
//     reverse += a[i].toUpperCase()
// } else {
//     reverse += a[i]
// }
// }
// return reverse
// }
// console.log(str("my name is abdullayev behzod"));



// 6-qoshimcha (oson) 

// function str(a) {
//     let nums = a.match(/\d+/g)
//     let result = []
//     if (!nums) return []
//     for (let i = 0; i < nums.length; i++) {
//         result.push(Number(nums[i]))
//     }
//     return result

// }
// console.log(str("fdj435fgb5789rpw3"));



// 7-qoshimcha (oson) 

// function num() {
//     let arr = [23, 12, 2, 4, 7, 5]
//     for (let i = 0; i < arr.length; i++) {
// arr[i] = Math.pow(arr[i], 3)
//     }
//     return arr
// }
// console.log(num());



// 8-qoshimcha (oson) 

// function str(a) {
// let result = a.split(" ")
// for (let i = 0; i < result.length; i++) {
// if (result[i].length > 0) {
// result[i] = result[i].slice(1)
// }
// }
// return result
// }
// console.log(str("my name is behzod"));




// 1- qoshimcha (orta)

// function num() {
//     let arr = [12, 21, 12, 21, 57, 49]
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
// if (!result.includes(arr[i])) {
//     result.push(arr[i])
// }

//     }
//     return result
// }
// console.log(num());



// 2-qoshimcha (orta) 

// function str (a) {
//     let result = ""
//     for (let i = a.length - 1; i >= 0; i--) {
// result += a[i]
//     }
//     return result
// }
// console.log(str("my name is behzod"));



// 3-qoshimcha (orta)

// function num () {
//     let arr = [12, 43, 64, 27, 11, 8]
//     let sum = 0
//     let multipy = 1
//     for (let i = 0; i < arr.length; i++) {
// if ( i % 2 === 0) {
//     sum += arr[i]
// } else {
//     multipy *= arr[i]
// }
//     }
// return {
//     sum,
//     multipy
// }
// }
// console.log(num());



// 4-qoshimcha (orta) 

// function str (a) {
//     let result = ""
//     for (let i = 1; i < a.length - 1; i++) {
// result += a[i]
//     }
//     return result
// }
// console.log(str("my name is behzod"));



// 5-qoshimcha (orta) 

//  function factorial(a) {
// if ( a === 0 || a === 1) {
//         return 1
// }
// return a * factorial(a - 1)


//  }
// console.log(factorial(4));

