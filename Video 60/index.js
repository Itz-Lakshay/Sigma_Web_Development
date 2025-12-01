// JavaScript is forgiving language as it throws very less error(eg it shows undefined instead of giving error)
console.log("This is strings tutorial")

let a = "Lakshay"
console.log(a)
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
console.log(a[5])
console.log(a[6])
// console.log(a[7]) (index starts from 0)

console.log(a.length)

let real_name = "Lakshay"
let friend = "aayush"

console.log("His name is " + real_name + " and his friend's name is " + friend)
//Instead of above i can also do below

console.log(`His name is ${real_name} and his friend's name is ${friend}`) //we can use backtic symbol to write like this and when we insert variables inside backtic string then it is called string interpolation

// console.log("Roh"an") not possible
console.log("Roh\"an")

let b = "Amrendra Bahubali"
console.log(b.toUpperCase())
console.log(b.toLowerCase())
console.log(b.length)
//length is a property and above 2 are functions

console.log(b.slice(1,4))
console.log(b.slice(1))

console.log(b.replace("Amrendra","Mahendra")) //2 occurence hui to pahli occurence se replace hoga
console.log(b.concat(" ",a, " Aishwariya"," Priya"," Rohan"))

console.log("   kdshg dksl  lkdsn      ".trim()) //remove whitespace from both end and starting

//Strings are immutable

console.log(b.charAt(0))
console.log(b.charAt(110))
console.log(b.indexOf("Am"))
console.log(b.indexOf("zz"))
console.log(b.startsWith("a"))
console.log(b.startsWith("A"))
console.log(b.endsWith("i"))