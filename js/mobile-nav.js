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



let movies = [
    {
        name: "Jurasic Park",
        year: 1993
    },
    {
        name: "Jurasic Park",
        year: 1993
    },
    {
        name: "Jurasic Park",
        year: 1993
    },
    {
        name: "Jurasic Park",
        year: 1993
    },
]

function showMovies() {
    const MOVIE_CONTAINER = document.getElementById("movie-container");

    let allMovies = "";

    for(let i= 0; i < movies.length; i++){
        allMovies+=`
            <div class="movie">
                <p>${movies[i].name}</p>
                <p>${movies[i].year}</p>
                <button onclick="deleteMovie(${i})">Eliminar</button>
                <button onclick="showInfo(${i})">Mostrar Info en Consola</button>
            </div>
    `;
    }
    MOVIE_CONTAINER.innerHTML = allMovies;
}
function deleteMovie(index){
    movies.splice(indexedDB, 1);
    showMovies();
}
function showInfo(index){
    console.log(`La pelicula de título ${movies[index].name} del año ${movies[index].year}`);
    showMovies();
}

showMovies();