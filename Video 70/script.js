function randColor(){
    return "#"+Math.random().toString(16).slice(2,8)
}

let x = document.body.children[0].children

for (let i = 0; i < x.length; i++) {
    x[i].style.color = randColor()
    x[i].style.backgroundColor = randColor()
}

