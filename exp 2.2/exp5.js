function filterProducts() {
    let value = document.getElementById("category").value;
    let cards = document.getElementsByClassName("card");

    for (let i = 0; i < cards.length; i++) {
        if (value === "all" || cards[i].classList.contains(value)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}
