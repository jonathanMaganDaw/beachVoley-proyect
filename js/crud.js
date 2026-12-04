// Initial array of tournament objects
let tournaments = [
    { tournament: "Open Las Canteras", date: "2026-12-19", level: "Intermedio", price: 20 },
    { tournament: "Copa Iniciación", date: "2027-01-16", level: "Principiante", price: 12 },
    { tournament: "Circuito Élite Arena", date: "2027-03-13", level: "Avanzado", price: 30 },
];

// Position of the tournament being edited (-1 when adding a new one)
let editingId = -1;

function listenOnTournamentFormSubmit() {
    const tournamentForm = document.getElementById("torneo-form");
    tournamentForm.addEventListener("submit", saveTournament);
}

function listenOnCancelButton() {
    const cancelButton = document.getElementById("btn-cancelar");
    cancelButton.addEventListener("click", resetForm);
}

// CREATE and UPDATE: when the form is submitted
function saveTournament(event) {
    event.preventDefault();
    const tournament = event.target.tournament.value;
    const date = event.target.date.value;
    const level = event.target.level.value;
    const price = event.target.price.value;

    if (!tournament || !date || !price) {
        console.log("Faltan datos.");
        return;
    }

    const newTournament = {
        tournament: tournament, date: date, level: level, price: price
    };

    if (editingId == -1) {
        tournaments.push(newTournament);
        console.log(`Se ha añadido el torneo ${tournament}`);
    } else {
        tournaments[editingId] = newTournament;
        console.log(`Se ha modificado el torneo ${tournament}`);
    }

    resetForm();
    showTournaments();
}

// READ: show all tournaments
function showTournaments() {
    const tournamentListContainer = document.getElementById("torneos-list");

    let allTournaments = "";

    for (let i = 0; i < tournaments.length; i++) {
        allTournaments += `
            <article class="torneo-item">
                <div class="torneo-body">
                    <h3 class="card-title">${tournaments[i].tournament}</h3>
                    <div class="torneo-meta">
                        <span class="torneo-badge">${tournaments[i].level}</span>
                        <span>Fecha: ${tournaments[i].date}</span>
                        <span>Precio: ${tournaments[i].price} €</span>
                    </div>
                    <div class="crud-actions">
                        <button class="crud-btn" onclick="editTournament(${i})">Editar</button>
                        <button class="crud-btn crud-btn-danger" onclick="deleteTournament(${i})">Eliminar</button>
                    </div>
                </div>
            </article>
        `;
    }

    tournamentListContainer.innerHTML = allTournaments;
}

// UPDATE: fill the form with the data of the tournament
function editTournament(id) {
    console.log(`Se pulsó el botón Editar del torneo ${id}`);

    const tournamentForm = document.getElementById("torneo-form");
    const formTitle = document.getElementById("form-title");
    const saveButton = document.getElementById("btn-guardar");
    const cancelButton = document.getElementById("btn-cancelar");

    tournamentForm.tournament.value = tournaments[id].tournament;
    tournamentForm.date.value = tournaments[id].date;
    tournamentForm.level.value = tournaments[id].level;
    tournamentForm.price.value = tournaments[id].price;

    editingId = id;

    formTitle.textContent = "Editar torneo";
    saveButton.textContent = "Guardar cambios";
    cancelButton.hidden = false;
}

// DELETE: remove a tournament
function deleteTournament(id) {
    console.log(`Se pulsó el botón Eliminar del torneo ${id}`);

    tournaments.splice(id, 1);

    resetForm();
    showTournaments();
}

function resetForm() {
    const tournamentForm = document.getElementById("torneo-form");
    const formTitle = document.getElementById("form-title");
    const saveButton = document.getElementById("btn-guardar");
    const cancelButton = document.getElementById("btn-cancelar");

    tournamentForm.reset();

    editingId = -1;

    formTitle.textContent = "Añadir torneo";
    saveButton.textContent = "Guardar torneo";
    cancelButton.hidden = true;
}

showTournaments();
listenOnTournamentFormSubmit();
listenOnCancelButton();