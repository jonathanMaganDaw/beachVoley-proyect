// Dropdown menu for mobile format

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navIcon = navToggle.querySelector("i");
const navLinks = document.querySelectorAll(".nav-link");

// Clicking the icon opens or closes the menu
navToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    // Change the icon: bars when closed, X when open
    navIcon.classList.toggle("fa-bars");
    navIcon.classList.toggle("fa-xmark");
});

// Clicking a link closes the menu
for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
        navMenu.classList.remove("open");
        navIcon.classList.add("fa-bars");
        navIcon.classList.remove("fa-xmark");
    });
}