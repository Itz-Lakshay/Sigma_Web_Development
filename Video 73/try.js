function createCard(title,cName,views,monthsOld,duration,thumbnail){
    // complete this function
    let card = document.querySelector(".card")

    let img = document.createElement("img")
    img.src = thumbnail
    img.alt = title
    card.appendChild(img)

    let dur = document.createElement("p")
    dur.innerText = duration
    dur.classList.add("duration")
    card.appendChild(dur)

    let head = document.createElement("h1")
    head.innerText = title
    head.classList.add("heading")
}

//Sample call->
createCard("Introduction to Backend | Sigma Web Dev video #2","CodeWithHarry",560000,7,"31:22","https://i.ytimg.com/vi/KtL-SQ20Q0s/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLDPqs5LtUVsb50otOywVTZEmI75fg")