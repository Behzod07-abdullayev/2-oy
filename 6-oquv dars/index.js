// 1-high order function 

// function a () {
//     console.log("salom");
    
// }

// function otherfunction(func) {
// return func ()
// }
// otherfunction(a)




// 2-callback function 

// function func (a, b) {
//     return a + b
// }

// function otherfunc (num1, num2, other) {
//     let result = {divide : num1 / num2,
//         minus : num1 - num2,
//         multiply :num1 * num2

//     }
// result.func = other(num1, num2)
// return result
// }
// console.log(otherfunc(3, 8, func));




// function first ( a, b) {
//     return a + b
// }


// function second (num1, num2, third ) {
//     let result = {minus : num1 - num2,
//         divide:  num1 / num2,
//         multiply : num1 * num2
//     }
//     result.first = third ( num1, num2, third)
//     return result
// }
// console.log(second(3, 7, first));




// function callback () {
//     console.log("sening isming kim");
// }

// function call (worker) {
// for (let i = 0; i < 100000000000; i++) {
// }
// worker()
// }
// call(callback)




// 3-constructor function 

// function Temp(name,surname,age) {
//     this.name = name
//     this.surname = surname
//     this.age = age
// }
// let newObj = new Temp ("behzod" , "abdullayev", "18")
// let newObj2 = new Temp ("shahzod" , "abdullayev", "21")
// console.log(newObj2);




// 4-constructor function 

// function num (a) {
//     return function (b) {
//         return Math.pow(a, b)
//     }
// }
// console.log(num(2)(8));




// 5-closure function 

// function first(a) {
//     function inner(b) {
//         return a * b
//     }
//     return inner
// }
// console.log(first(6)(12));




// 6-recursive function 

// function factorial(x){
//     if (x === 0 || x === 1) {
//         return 1
//     }
//     return x * factorial(x - 1) 
// }
// console.log(factorial(7));




// for of 

// let obj = [
//     {
//         name : "kichkintoy",
//         surname : "abdullaye",
//         age : 12
//     },
//     {
//         name : "abdullajon",
//         surname : "abdullayev",
//         age : 15
//     },
//        {
//         name : "behzod",
//         surname : "abdullayevv",
//         age : 18
//     },
//        {
//         name : "shahzod",
//         surname : "abdullayevvv",
//         age : 21
//     }
// ]

// for (let item of obj){
//     console.log(item.age);
    
// }



// for in 

// let obj = {
//     name : "behzod",
//     surname : "abdullayev",
//     age : 18
// }
// for (let key in obj) {
//     console.log(obj[key]);
    
// }