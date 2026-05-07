console.log("Code running...");



function playSnake() {
    document.getElementById("snake").style.opacity = "0.5"
    document.getElementById("heading").innerHTML="Computer Choose >>>"
    let getrandom = Math.ceil(Math.random() * 3)

    console.log("snake clicked...")
    if (getrandom == 1) {

        document.getElementById("computer").src = "Snake.jpg";
        document.getElementById("para").innerHTML = " Match Tyyyy ";
        document.getElementById("para").style.color = "blue"
    }
    else if (getrandom == 2) {
        document.getElementById("computer").src = "Water.jpg"
        document.getElementById("para").innerHTML = "You Win ";
        document.getElementById("para").style.color = "green"
    }
    else {
        document.getElementById("computer").src = "Gun.jpg"
        document.getElementById("para").innerHTML = "Computer Win !"
        document.getElementById("para").style.color = "red"
    }


}


function playWater() {
    document.getElementById("water").style.opacity = "0.5"
    document.getElementById("heading").innerHTML="Computer Choose >>>"
    let getrandom = Math.ceil(Math.random() * 3)

    if (getrandom == 1) {
        document.getElementById("computer").src = "Snake.jpg";
        document.getElementById("para").innerHTML = " Computer Win !";
        document.getElementById("para").style.color = "red"
    }
    else if (getrandom == 2) {
        document.getElementById("computer").src = "Water.jpg"
        document.getElementById("para").innerHTML = "Tyyyy ";
        document.getElementById("para").style.color = "blue"
    }
    else {
        document.getElementById("computer").src = "Gun.jpg"
        document.getElementById("para").innerHTML = "You Win !"
        document.getElementById("para").style.color = "green"
    }
}

function playGun() {
    document.getElementById("gun").style.opacity = "0.5"
    document.getElementById("heading").innerHTML="Computer Choose >>>"
    let getrandom = Math.ceil(Math.random() * 3)

    if (getrandom == 1) {
        document.getElementById("computer").src = "Snake.jpg";
        document.getElementById("para").innerHTML = " You Win ";
        document.getElementById("para").style.color = "green"
    }
    else if (getrandom == 2) {
        document.getElementById("computer").src = "Water.jpg"
        document.getElementById("para").innerHTML = "Computer Win !";
        document.getElementById("para").style.color = "blue"
    }
    else {
        document.getElementById("computer").src = "Gun.jpg"
        document.getElementById("para").innerHTML = "Tyyyyy Match"
        document.getElementById("para").style.color = "blue"
    }
}