// Tournaments CRUD (data in JSON format)

// Data in JSON format (kept in memory while the page is open)
let torneos = JSON.parse(`[
    { "id": 1, "nombre": "Open Las Canteras", "fecha": "2026-12-19", "nivel": "Intermedio", "precio": 20 },
    { "id": 2, "nombre": "Copa Iniciación", "fecha": "2027-01-16", "nivel": "Principiante", "precio": 12 },
    { "id": 3, "nombre": "Circuito Élite Arena", "fecha": "2027-03-13", "nivel": "Avanzado", "precio": 30 }
]`);

const form = document.getElementById("torneo-form");
const formTitle = document.getElementById("form-title");
const inputId = document.getElementById("torneo-id");
const inputNombre = document.getElementById("torneo-nombre");
const inputFecha = document.getElementById("torneo-fecha");
const inputNivel = document.getElementById("torneo-nivel");
const inputPrecio = document.getElementById("torneo-precio");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const lista = document.getElementById("torneos-list");

// READ: show all tournaments
function mostrarTorneos() {
    lista.innerHTML = "";

    for (let i = 0; i < torneos.length; i++) {
        const t = torneos[i];
        lista.innerHTML += `
            <article class="torneo-item">
                <div class="torneo-body">
                    <h3 class="card-title">${t.nombre}</h3>
                    <div class="torneo-meta">
                        <span class="torneo-badge">${t.nivel}</span>
                        <span>Fecha: ${t.fecha}</span>
                        <span>Precio: ${t.precio} €</span>
                    </div>
                    <div class="crud-actions">
                        <button class="crud-btn" onclick="editarTorneo(${t.id})">Editar</button>
                        <button class="crud-btn crud-btn-danger" onclick="eliminarTorneo(${t.id})">Eliminar</button>
                    </div>
                </div>
            </article>
        `;
    }
}

// CREATE and UPDATE: when the form is submitted
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (inputId.value == "") {
        // Create a new tournament
        const nuevo = {
            id: Date.now(),
            nombre: inputNombre.value,
            fecha: inputFecha.value,
            nivel: inputNivel.value,
            precio: inputPrecio.value
        };
        torneos.push(nuevo);
    } else {
        // Modify an existing tournament
        for (let i = 0; i < torneos.length; i++) {
            if (torneos[i].id == inputId.value) {
                torneos[i].nombre = inputNombre.value;
                torneos[i].fecha = inputFecha.value;
                torneos[i].nivel = inputNivel.value;
                torneos[i].precio = inputPrecio.value;
            }
        }
    }

    limpiarFormulario();
    mostrarTorneos();
});

// UPDATE: fill the form with the tournament data
function editarTorneo(id) {
    for (let i = 0; i < torneos.length; i++) {
        if (torneos[i].id == id) {
            inputId.value = torneos[i].id;
            inputNombre.value = torneos[i].nombre;
            inputFecha.value = torneos[i].fecha;
            inputNivel.value = torneos[i].nivel;
            inputPrecio.value = torneos[i].precio;
        }
    }
    formTitle.textContent = "Editar torneo";
    btnGuardar.textContent = "Guardar cambios";
    btnCancelar.hidden = false;
}

// DELETE: remove a tournament
function eliminarTorneo(id) {
    torneos = torneos.filter(function (t) {
        return t.id != id;
    });
    mostrarTorneos();
}

function limpiarFormulario() {
    form.reset();
    inputId.value = "";
    formTitle.textContent = "Añadir torneo";
    btnGuardar.textContent = "Guardar torneo";
    btnCancelar.hidden = true;
}

btnCancelar.addEventListener("click", limpiarFormulario);

mostrarTorneos();