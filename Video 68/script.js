console.log("Lakshay")
let boxes = document.getElementsByClassName("box")
console.log(boxes)

// boxes[2].style.backgroundColor = "pink"

document.getElementById("pinkbox").style.backgroundColor = "pink"

document.querySelector(".box").style.backgroundColor = "green" //it will match with only first selector

console.log(document.querySelectorAll(".box")) //it will return the node list having class box
// document.querySelectorAll(".box").style.backgroundColor = "green" This will not work as the line is returning node list 

document.querySelectorAll(".box").forEach(e =>{
    // console.log(e)
    // e.style.backgroundColor = "green"
})

console.log(document.getElementsByTagName("div")) //it will return html collection of all the divs including parent div and every div 

e = document.getElementsByTagName("div")
console.log(e[5].matches("#pinkbox")) //it returns true or false based on whether the selector matches the element or not
console.log(e[3].matches("#pinkbox"))

console.log(e[3].closest("#pinkbox")) //it is giving null because neither it nor its parent is matching this id
console.log(e[3].closest(".container")) //it returns the closest element having that css selector
console.log(e[3].closest("html"))

console.log(document.querySelector(".container").contains(e[2])) //it checks whether element a contains element b or not and returns true and false acc to it
console.log(document.querySelector(".container").contains(e[0])) //every element also contains itself
console.log(document.querySelector(".container").contains(document.querySelector("body")))
console.log(document.querySelector("body").contains(document.querySelector(".container")))