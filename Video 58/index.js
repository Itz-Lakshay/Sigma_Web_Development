// function nice(name) {
//     console.log("Hey " + name + "! You are nice!!")
//     console.log("Hey " + name + "! You are good!!")
//     console.log("Hey " + name + "! Your t-shirt is awsome!!")
//     console.log("Hey " + name + "! Your are following a good course!!")
// }

// console.log("Hey lakshay! You are nice!!")
// console.log("Hey lakshay! You are good!!")
// console.log("Hey lakshay! Your t-shirt is awsome!!")
// console.log("Hey lakshay! Your are following a good course!!")

// nice("Hagimaru")

// nice("Dorara")

function sum(a,b,c=3) { //c is default parameter
    // console.log(a+b)
    console.log(a,b,c)
    return(a+b+c)
}

sum(89,11)

result1 = sum(3,5)
result2 = sum(13,15)
result3 = sum(34,57,1)

console.log("The sum of these numbers is " + result1)
console.log("The sum of these numbers is " + result2)
console.log("The sum of these numbers is " + result3)

result = sum(3)
console.log(result) //It will give error NaN(Not a Number) (undefined+number = Nan)

const func1 = (x)=>{
    console.log("I am an arrow function",x)
}

func1(82)
func1(23)
func1(45)