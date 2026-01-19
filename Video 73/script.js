    function createCard(title, cName, views, monthsOld, duration, thumbnail) {

        let container = document.getElementById("container");

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <div class="thumbnail">
                <img src="${thumbnail}" alt="thumbnail">
                <span class="duration">${duration}</span>
            </div>

            <div class="card-content">
                <div class="title">${title}</div>
                <div class="meta">
                    ${cName} • ${views} views • ${monthsOld} months ago
                </div>
            </div>
        `;

        container.appendChild(card);
    }

    // Example call
    createCard(
        "JavaScript Exercise 13 Explained",
        "CodeWithHarry",
        "1.2M",
        6,
        "12:45",
        "https://i.ytimg.com/vi/1Rs2ND1ryYc/maxresdefault.jpg"
    );