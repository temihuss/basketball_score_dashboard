let homeScore = 0
let guestScore = 0

let homeStoreEl = document.getElementById("home-el")
let guestStoreEl = document.getElementById("guest-el")

function addScore(team, point) {
    if (team == 'home') {
        homeScore += point
        homeStoreEl.textContent = homeScore
    }

    else if (team == 'guest') {
        guestScore += point
        guestStoreEl.textContent = guestScore
    }
}

function resetGame() {
    homeScore = 0
    guestScore = 0
    homeStoreEl.textContent = 0
    guestStoreEl.textContent = 0
}