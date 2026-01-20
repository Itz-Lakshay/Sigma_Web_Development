let button = document.getElementById("btn")

button.addEventListener("click",()=>{
    // alert("I was clicked. Yayy!!")
    document.querySelector(".box").innerHTML="<b>Yayy!! you were clicked</b> <br>Enjoy your click"
})

button.addEventListener("dblclick",()=>{
    alert("I was double clicked. Yayy!!")
})

// button.addEventListener("keydown",(e)=>{
//     console.log(e)
// })
document.addEventListener("keydown",(e)=>{
    console.log(e)
    console.log(e.key,e.keyCode)
})
