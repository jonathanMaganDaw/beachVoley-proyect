function listenOnNavToggle() {
    const navToggle = document.querySelector(".nav-toggle");
    navToggle.addEventListener("click", toggleMenu);
}


// Clicking the icon opens or closes the menu
function toggleMenu() {
    console.log("Se pulsó el botón del menú");
    const navMenu = document.getElementById("nav-menu");

    navMenu.classList.toggle("open");
}



listenOnNavToggle();




let redBoxActualColor = "gray";


function listenOnRedButton() {
    const RED_BOX = document.getElementById("red-box");
    RED_BOX.addEventListener("click", changeColor);
}

function changeColor() {
    const RED_BOX = document.getElementById("red-box");
    RED_BOX.style.backgroundColor = "red";

    if (redBoxActualColor == "gray") {
        RED_BOX.style.backgroundColor = "red";
        redBoxActualColor = "red";
        console.log("cambio el color a rojo");
        return;
    }
    RED_BOX.style.backgroundColor = "gray";
    redBoxActualColor = "gray";
    console.log("cambio el color a gris");
}


listenOnRedButton();
