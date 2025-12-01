// Create a business name generator by combining list of adjectives and shop name and another word

// Adjectives:
// Crazy
// Amazing
// Fire

// Shop Name:
// Engine
// Foods
// Garments

// Another Word:
// Bros
// Limited
// Hub

let adjective,_name,word

let obj_adj={
    1:"Crazy",
    2:"Amazing",
    3:"Fire"
}

let obj_name={
    1:"Engine",
    2:"Foods",
    3:"Garments"
}

let obj_word={
    1:"Bros",
    2:"Limited",
    3:"Hub"
}

let a = Math.random()
let b = Math.random()
let c = Math.random()

if(a<=0.33){
    adjective = obj_adj[1]
}
else if(a>0.33 && a<=0.66){
    adjective = obj_adj[2]
}
else{
    adjective = obj_adj[3]
}

if(b<=0.33){
    _name = obj_name[1]
}
else if(b>0.33 && b<=0.66){
    _name = obj_name[2]
}
else{
    _name = obj_name[3]
}

if(c<=0.33){
    word = obj_word[1]
}
else if(c>0.33 && c<=0.66){
    word = obj_word[2]
}
else{
    word = obj_word[3]
}

let business_name = `${adjective} ${_name} ${word}`
console.log(`Your Business Name : ${business_name}`)