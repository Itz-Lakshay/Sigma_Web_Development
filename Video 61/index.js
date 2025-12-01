/*
Excercise - 9 Create a faulty calculator using JavaScript

This faulty calculator does following:->
1. It takes 2 numbers as input from user
2. It performs wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

3. It performs wrong operation 10% of the time
*/

let random = Math.random()
// console.log(random)
let a = prompt("Enter First Number: ")
let c = prompt("Enter Operation: ")
let b = prompt("Enter Second Number: ")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}

if(random>0.1){
    alert(`The result is ${eval (`${a} ${c} ${b}`)}`) //we should be careful while using eval in production websites
}
else{
    c = obj[c]
    alert(`The result is ${eval (`${a} ${c} ${b}`)}`)
}