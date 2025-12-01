let arr = [1,2,4,5,7]
//   Index 0,1,2,3,4
// console.log(arr)
// console.log(arr.length)
//arrays are mutable
// console.log(arr[4])

arr[0]=566
// console.log(arr[0])
// console.log(arr,typeof arr)

console.log(arr.toString())
console.log(arr.join(" $ "))
console.log(arr.pop())
console.log(arr)
console.log("push method returns length of the new array "+arr.push("Lakshay"))
console.log(arr)

console.log("Removes first element and returns it "+arr.shift())
console.log(arr)

console.log("Unshift adds element to first position and returns new length "+arr.unshift(9))
console.log(arr)

//shift and pop bhai
//unshift and push bhai
// delete arr[3]
console.log("delete returns true/false:-> "+delete arr[3])
console.log(arr)
console.log(arr.length)
console.log(arr[3])
//Memory is allocated to array but there is no value as we have deleted the value only,not the memory allocation

a1 = [1,2,3]
a2 = [4,5,6]
a3 = [7,8,9]

console.log(a1.concat(a2,a3)) //It doesnt change the exsisiting array
console.log(a1)

arr.sort()
console.log(arr)

let numbers = [11,22,33,44,55]
console.log("splice will return the numbers which will be removed "+numbers.splice(2,4)) //we have to give the starting element and then no of elements we want to remove
console.log(numbers)

let x = [184,24,463,23]
x.splice(0,1,89,98) //we have to give the starting element and then no of elements we want to remove and here we are also giving 2 other elements which will be added in their place
console.log(x)

let y = [1,2,3,4,5]
console.log(y.slice(1,4))

y.reverse()
console.log(y)
