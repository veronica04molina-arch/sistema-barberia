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

// Mostrar fecha actual

const agendaDate = document.getElementById("agendaDate");

function formatDate() {

    const dias = [
        "Domingo", "Lunes", "Martes", "Miércoles",
        "Jueves", "Viernes", "Sábado"
    ];

    const meses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const hoy = new Date();

    const diaSemana = dias[hoy.getDay()];

    const dia = hoy.getDate();

    const mes = meses[hoy.getMonth()];

    const anio = hoy.getFullYear();

    return `${diaSemana}, ${dia} de ${mes} del ${anio}`;

}

if (agendaDate) {

    agendaDate.textContent = formatDate();

}

// Horarios base (de 9 AM a 7 PM, cada hora)

const HORARIOS = [
    "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00",
    "17:00", "18:00", "19:00"
];

function formatHoraDisplay(hora24) {

    const [h, m] = hora24.split(":").map(Number);

    const ampm = h >= 12 ? "PM" : "AM";

    const h12 = h % 12 || 12;

    return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;

}

// Generar fila vacía o con datos

function crearFila(hora, cita) {

    const tr = document.createElement("tr");

    // Columna Hora

    const tdHora = document.createElement("td");

    tdHora.className = "time-cell";

    tdHora.textContent = formatHoraDisplay(hora);

    tr.appendChild(tdHora);

    if (!cita || cita.estado === "BLOQUEADO") {

        // Fila sin cita o bloqueada

        const tdCliente = document.createElement("td");

        tdCliente.className = "client-cell";

        tdCliente.textContent = cita && cita.estado === "BLOQUEADO" ? "—" : "—";

        tr.appendChild(tdCliente);

        const tdServicio = document.createElement("td");

        tdServicio.className = "service-cell";

        tdServicio.textContent = cita && cita.estado === "BLOQUEADO" ? "—" : "—";

        tr.appendChild(tdServicio);

        const tdEstado = document.createElement("td");

        const badge = document.createElement("span");

        badge.className = "estado-badge";

        if (cita && cita.estado === "BLOQUEADO") {

            badge.classList.add("bloqueado");

            badge.textContent = "Bloqueado";

        } else {

            badge.classList.add("disponible");

            badge.textContent = "Disponible";

        }

        tdEstado.appendChild(badge);

        tr.appendChild(tdEstado);

        const tdAccion = document.createElement("td");

        if (cita && cita.estado === "BLOQUEADO") {

            const btn = document.createElement("button");

            btn.className = "action-btn unblock";

            btn.textContent = "Desbloquear";

            btn.addEventListener("click", () => desbloquearHorario(cita.id, hora));

            tdAccion.appendChild(btn);

        } else {

            const btn = document.createElement("button");

            btn.className = "action-btn block";

            btn.textContent = "Bloquear horario";

            btn.addEventListener("click", () => bloquearHorario(hora));

            tdAccion.appendChild(btn);

        }

        tr.appendChild(tdAccion);

    } else {

        // Cita con datos

        const tdCliente = document.createElement("td");

        tdCliente.className = "client-cell";

        tdCliente.textContent = cita.cliente?.nombre || "Cliente";

        tr.appendChild(tdCliente);

        const tdServicio = document.createElement("td");

        tdServicio.className = "service-cell";

        tdServicio.textContent = cita.servicio?.nombre || "—";

        tr.appendChild(tdServicio);

        const tdEstado = document.createElement("td");

        const badge = document.createElement("span");

        badge.className = "estado-badge";

        const estado = (cita.estado || "pendiente").toLowerCase();

        const estadoMap = {
            "pendiente": { class: "pendiente", text: "Pendiente" },
            "confirmada": { class: "confirmada", text: "Confirmada" },
            "completada": { class: "completada", text: "Completada" },
            "cancelada": { class: "cancelada", text: "Cancelada" }
        };

        const info = estadoMap[estado] || { class: "pendiente", text: "Pendiente" };

        badge.classList.add(info.class);

        badge.textContent = info.text;

        tdEstado.appendChild(badge);

        tr.appendChild(tdEstado);

        const tdAccion = document.createElement("td");

        const btn = document.createElement("button");

        btn.className = "action-btn details";

        btn.textContent = "Ver detalles";

        btn.addEventListener("click", () => verDetalles(cita));

        tdAccion.appendChild(btn);

        tr.appendChild(tdAccion);

    }

    return tr;

}

// Cargar la agenda del día

async function cargarAgenda() {

    const tbody = document.getElementById("agendaBody");

    tbody.innerHTML = "";

    try {

        const barberoId = usuario.id;

        const response = await fetch(
            `http://localhost:8080/api/citas/barbero/${barberoId}/hoy`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {

            const citas = await response.json();

            // Mapa de hora -> cita

            const mapaCitas = {};

            citas.forEach(c => {

                const fecha = new Date(c.fechaHora);

                const hora = `${String(fecha.getHours()).padStart(2, "0")}:${String(fecha.getMinutes()).padStart(2, "0")}`;

                mapaCitas[hora] = c;

            });

            // Generar filas para cada horario

            HORARIOS.forEach(hora => {

                const cita = mapaCitas[hora] || null;

                const fila = crearFila(hora, cita);

                tbody.appendChild(fila);

            });

        } else {

            // Si no hay respuesta, mostrar horarios disponibles

            HORARIOS.forEach(hora => {

                const fila = crearFila(hora, null);

                tbody.appendChild(fila);

            });

        }

    } catch (error) {

        console.log("Error al cargar agenda:", error);

        // Mostrar horarios disponibles por defecto

        HORARIOS.forEach(hora => {

            const fila = crearFila(hora, null);

            tbody.appendChild(fila);

        });

    }

}

// Bloquear horario

async function bloquearHorario(hora) {

    try {

        const barberoId = usuario.id;

        const hoy = new Date();

        const [h, m] = hora.split(":").map(Number);

        const fechaHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), h, m);

        const response = await fetch(
            "http://localhost:8080/api/citas",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    barbero: { id: barberoId },
                    fechaHora: fechaHora.toISOString(),
                    estado: "BLOQUEADO",
                }),
            }
        );

        if (response.ok) {

            cargarAgenda();

        } else {

            console.log("Error al bloquear horario");

        }

    } catch (error) {

        console.log("Error al bloquear horario:", error);

    }

}

// Desbloquear horario

async function desbloquearHorario(citaId, hora) {

    if (!citaId) return;

    try {

        const response = await fetch(
            `http://localhost:8080/api/citas/${citaId}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (response.ok) {

            cargarAgenda();

        } else {

            console.log("Error al desbloquear horario");

        }

    } catch (error) {

        console.log("Error al desbloquear horario:", error);

    }

}

// Ver detalles de una cita

function verDetalles(cita) {

    // Redirigir al dashboard o mostrar modal

    // Por ahora redirige al dashboard

    window.location.href = `../dashboard-barbero/dashboard-barbero.html`;

}

// Refresh button

const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {

    refreshBtn.addEventListener("click", () => {

        cargarAgenda();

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

cargarAgenda();