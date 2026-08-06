// Obtener usuario almacenado

const usuario = JSON.parse(localStorage.getItem("usuario"));

// Validar sesión

if (!usuario) {

    window.location.href = "../../login/login.html";

}

// Mostrar nombre del barbero en el topbar

const topbarUserText = document.getElementById("topbar-user-text");

if (topbarUserText) {

    topbarUserText.textContent = usuario.nombre || "Carlos Martínez";

}

// Cargar servicios desde Spring Boot

async function cargarServicios() {

    const tbody = document.getElementById("servicesBody");

    tbody.innerHTML = "";

    try {

        const response = await fetch(
            "http://localhost:8080/api/servicios",
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {

            const servicios = await response.json();

            if (servicios.length === 0) {

                mostrarVacio(tbody);

                return;

            }

            servicios.forEach(servicio => {

                const fila = crearFila(servicio);

                tbody.appendChild(fila);

            });

        } else {

            // Si la API no responde, cargar datos por defecto

            cargarPorDefecto(tbody);

        }

    } catch (error) {

        console.log("Error al cargar servicios:", error);

        cargarPorDefecto(tbody);

    }

}

// Datos por defecto si la API no está disponible

function cargarPorDefecto(tbody) {

    const defaultServices = [
        { id: 1, nombre: "Corte de cabello", duracion: "30 minutos", precio: "Se define en el establecimiento" },
        { id: 2, nombre: "Corte + barba", duracion: "50 minutos", precio: "Se define en el establecimiento" },
        { id: 3, nombre: "Arreglo de barba", duracion: "20 minutos", precio: "Se define en el establecimiento" },
    ];

    defaultServices.forEach(servicio => {

        const fila = crearFila(servicio);

        tbody.appendChild(fila);

    });

}

function mostrarVacio(tbody) {

    const tr = document.createElement("tr");

    const td = document.createElement("td");

    td.colSpan = 4;

    td.className = "services-empty";

    td.textContent = "No hay servicios registrados. Agrega uno nuevo.";

    tr.appendChild(td);

    tbody.appendChild(tr);

}

// Crear fila de la tabla

function crearFila(servicio) {

    const tr = document.createElement("tr");

    // Nombre

    const tdNombre = document.createElement("td");

    tdNombre.className = "service-name";

    tdNombre.textContent = servicio.nombre || "—";

    tr.appendChild(tdNombre);

    // Duración

    const tdDuracion = document.createElement("td");

    tdDuracion.className = "service-duration";

    tdDuracion.textContent = servicio.duracion || "—";

    tr.appendChild(tdDuracion);

    // Precio

    const tdPrecio = document.createElement("td");

    tdPrecio.className = "service-price";

    tdPrecio.textContent = servicio.precio || "—";

    tr.appendChild(tdPrecio);

    // Acciones

    const tdAccion = document.createElement("td");

    const btnEdit = document.createElement("button");

    btnEdit.className = "service-action-btn edit";

    btnEdit.textContent = "Editar";

    btnEdit.addEventListener("click", () => editarServicio(servicio));

    tdAccion.appendChild(btnEdit);

    const btnDelete = document.createElement("button");

    btnDelete.className = "service-action-btn delete";

    btnDelete.textContent = "Eliminar";

    btnDelete.addEventListener("click", () => eliminarServicio(servicio.id));

    tdAccion.appendChild(btnDelete);

    tr.appendChild(tdAccion);

    return tr;

}

// Editar servicio

function editarServicio(servicio) {

    // Placeholder - redirigir o mostrar modal

    console.log("Editar servicio:", servicio);

    alert(`Editar servicio: ${servicio.nombre}`);

}

// Eliminar servicio

async function eliminarServicio(id) {

    if (!confirm("¿Estás seguro de eliminar este servicio?")) return;

    try {

        const response = await fetch(
            `http://localhost:8080/api/servicios/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {

            cargarServicios();

        } else {

            console.log("Error al eliminar servicio");

        }

    } catch (error) {

        console.log("Error al eliminar servicio:", error);

    }

}

// Agregar servicio

const addServiceBtn = document.getElementById("addServiceBtn");

if (addServiceBtn) {

    addServiceBtn.addEventListener("click", () => {

        // Placeholder - abrir modal o redirigir

        alert("Funcionalidad para agregar servicio (conectar con formulario)");

    });

}

// Cerrar sesión

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", (event) => {

        event.preventDefault();

        localStorage.removeItem("usuario");

        window.location.href = "../../login/login.html";

    });

}

// Inicializar

cargarServicios();