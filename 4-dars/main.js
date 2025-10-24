// 1-masala 

// let arr = [40 , 45, 50, 55,]
// let avg = 0
// for (let i = 0; i < arr.length; i++) {  
//     avg+=arr[i] / 4
// }  
// console.log(avg);



// 2-masala 

// let n = 4355
// let str = n.toString()
// let sum = 0
// for (let i = 0; i < str.length; i++) {
// sum += +str[i]
// }
// console.log(sum);



// 3-masala 

// let words = "salom hammaga"
// let result =""
// result += words[0].toUpperCase()
// for (let i = 1; i < words.length; i++){
//     if (words[i - 1] === " ") {
// result += words[i].toUpperCase()
//     }
//     else {
//         result += words [i]
//     }
// }
// console.log(result);



// 4-masala 

// let words = "salom hammaga nima gaplar qalay";
// let qosh = 0; 
// let lengths = []; 

// for (let i = 0; i < words.length; i++) {
//     if (words[i] !== " ") {
//         qosh++;
//     } else {
//         lengths[lengths.length] = qosh; 
//         qosh = 0;
//     } 
// }
// if (qosh > 0) {
//     lengths[lengths.length] = qosh;
// }
// console.log(lengths);



// 5-masala

// let str = "sal1342om ham2maga";
// let numbers = [];
// let current = ""; 

// for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//         current += str[i]; 
//     } else {
//         if (current !== "") { 
//             numbers[numbers.length] = Number(current);
//             current = ""; 
//         }
//     }
// }

// if (current !== "") {
//     numbers[numbers.length] = Number(current);
// }

// console.log(numbers);



// 6-masala

// let arr = [
//   {name: "bekzod",},
//   {name: "dfgbli"},
//   {name: "Sfsv"}
// ];
// arr[0].name = "Shahzod";
// arr[1].name = "Jasur";
// arr[2].name = "fgdfdd"
// console.log(arr);



// 7-masala

// let arr = [
//   { name: "Bekzod", age: 18 },
//   { name: "dsf", age: 19 },
//   { name: "tyrg", age: 20 }
// ]
// let sum = 0
// let count = 0
// for (let i = 0; i < arr.length; i++) {
//     for (let key in arr[i]) {
//         if (typeof arr[i][key] === "number") {
//             sum += arr[i][key]
//             count++
//         }
//     }
// }
// let average = sum / count
// console.log("Sonlarning orta arifmetigi:", average)



// 8-masala

// let str = "frtrglewh"
// let bor = false
// for (let i = 0; i < str.length; i++) {
//     if (str[i] >= 0 && str[i] <= 9) {
//         bor = true
//         break;
//     }
// }
// if (bor) {
//     console.log("raqam bor");
// }
// else {
//     console.log("raqam yoq");

// }



// 9-masala

// let arr = [43, "fgdfhg", "fdg", 32435, 43546];
// let yangiarr = []
// for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] === "number" && arr[i] % 2 === 1) {
//     } else {
//         yangiarr[yangiarr.length] = arr[i]
//     }
// }
// console.log(yangiarr);



// 10-masala

// let arr = [43, "fgdfhg", "fdg", 32435, 43546];
// let yangiarr = []
// for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] === "number" && arr[i] % 2 === 0) {
//     } else {
//         yangiarr[yangiarr.length] = arr[i]
//     }
// }
// console.log(yangiarr)



// 1-qoshimcha  (oson)

// let son =-423546
// if (son > 0) {
//     console.log(son + 5);
// }
// else {
//     console.log(son - 2);
    
// }



// 2-qoshimcha (oson) 

// let son =4354.3456
// let qoldiq = son % 3
// console.log(qoldiq);



// 3-qoshimcha (oson)

// let son = 3243
// console.log(son * 2);

 

// 4-qoshimcha (oson)

// let a = 45346
// let b = 43567
// let farq = b - a
// console.log(farq);



// 5-qoshimcha (oson) 

// let n =15
// for (let i = 1; i <=n; i++) {
//  console.log(i);
// }


// 1-qoshimcha (orta) 

// let son = 435
// let sum = 0
// let str = son.toString()
// for (let i = 0; i < str.length; i++) {
// sum+= +str[i]
// }
// console.log(sum);

 

// 2-qoshimcha (orta) 

// let son = 435
// let str = son.toString()
// let teskari = ""

// for (let i = str.length - 1; i >= 0; i--) {
//     teskari += str[i]
// }
// console.log(teskari)



// 3-masala (orta)

// for (let i = 2; i <= 100; i++) {
// console.log(i);
// }
 


// 7-masala (orta) 


// let son =4353
// if ( son % 7 == 0) {
//     console.log("bolinadi");
// } else {
//     console.log("bolinmaydi");
    
// }


