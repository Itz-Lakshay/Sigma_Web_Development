console.log(document.querySelector(".box"))
console.log(document.querySelector(".box").innerHTML)
console.log(document.querySelector(".container").innerHTML) //this will give html inside that particular container

console.log(document.querySelector(".box").innerText)
console.log(document.querySelector(".container").innerText)

console.log(document.querySelector(".container").outerHTML) //this will give html inside and the element itself(including element itself)

console.log(document.querySelector(".container").tagName) //tag is applicable for elements while node name is applicable for all types of nodes
console.log(document.querySelector(".container").nodeName)

console.log(document.querySelector(".container").textContent)

console.log(document.querySelector(".container").hidden)
// document.querySelector(".container").hidden = true

document.querySelector(".box").innerHTML = "Hey I am Lakshay"

console.log(document.querySelector(".box").hasAttribute("style"))
console.log(document.querySelector(".box").getAttribute("style"))
document.querySelector(".box").setAttribute("style","display: inline")
// console.log(document.querySelector(".box").attributes)
document.querySelector(".box").removeAttribute("style")

// document.designMode = "on"
// We can do changes in any website
// just write this in console

console.log(document.querySelector(".box").dataset)

// let div = document.createElement("div")
// div.innerHTML = "I have been inserted <b>by Lakshay</b>"
// div.setAttribute("class","created")
// document.querySelector(".container").append(div) //.append will add element in the end
// document.querySelector(".container").before(div)
// prepend will add element inside but at first not like append which add element inside but at last

let cont = document.querySelector(".container")
cont.insertAdjacentHTML("beforeend","<b> I am under the water. Please help me here too much raining ..... iuooooooo</b>")

// document.querySelector(".box").remove()
// document.querySelector(".box").remove()

console.log(document.querySelector(".container").classList)
console.log(document.querySelector(".container").className)

document.querySelector(".container").classList.add("Lakshay")
document.querySelector(".container").classList.remove("Lakshay")

//toggle means to change the state(if on then turn off, if off then turn on)
document.querySelector(".container").classList.toggle("Lakshay") //if lakshay class is present(here no) then remove class(here class will be added)
document.querySelector(".container").classList.toggle("Lakshay") //if lakshay class will be removed as it is already there
document.querySelector(".container").classList.toggle("red")