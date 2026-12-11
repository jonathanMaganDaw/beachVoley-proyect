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
