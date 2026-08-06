// Obtener usuario almacenado

const usuario = JSON.parse(localStorage.getItem("usuario"));

// Validar sesión

if (!usuario) {

    window.location.href = "../../login/login.html";

}

// Mostrar nombre del barbero

const welcomeNameNode = document.getElementById("welcome-user-name");

if (welcomeNameNode) {

    welcomeNameNode.textContent = usuario.nombre || "Carlos Martínez";

}

// Mostrar fecha actual

const currentDateNode = document.getElementById("currentDate");

function formatCurrentDate() {

    const dias = [
        "Domingo", "Lunes", "Martes", "Miércoles",
        "Jueves", "Viernes", "Sábado"
    ];

    const meses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const hoy = new Date();

    return `${dias[hoy.getDay()]}, ${hoy.getDate()} de ${meses[hoy.getMonth()]} del ${hoy.getFullYear()}`;

}

if (currentDateNode) {

    currentDateNode.textContent = formatCurrentDate();

}

// Cargar estadísticas y próxima cita desde Spring Boot

async function cargarDashboard() {

    try {

        const barberoId = usuario.id;

        // Obtener citas del día para el barbero

        const responseCitas = await fetch(
            `http://localhost:8080/api/citas/barbero/${barberoId}/hoy`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        if (responseCitas.ok) {

            const citas = await responseCitas.json();

            const totalHoy = citas.length;
            const pendientes = citas.filter(c => c.estado === "PENDIENTE").length;
            const confirmadas = citas.filter(c => c.estado === "CONFIRMADA").length;
            const completadas = citas.filter(c => c.estado === "COMPLETADA").length;

            document.getElementById("citasHoy").textContent = totalHoy;
            document.getElementById("citasPendientes").textContent = pendientes;
            document.getElementById("citasConfirmadas").textContent = confirmadas;
            document.getElementById("citasCompletadas").textContent = completadas;

            // Establecer la próxima cita (la más próxima pendiente o confirmada)

            const proximas = citas
                .filter(c => c.estado === "CONFIRMADA" || c.estado === "PENDIENTE")
                .sort((a, b) => new Date(a.fechaHora) - new Date(b.fechaHora));

            if (proximas.length > 0) {

                const next = proximas[0];

                document.getElementById("nextEstado").textContent =
                    next.estado === "CONFIRMADA" ? "Confirmada" : "Pendiente";

                document.getElementById("nextCliente").textContent =
                    next.cliente?.nombre || "Cliente";

                document.getElementById("nextServicio").textContent =
                    next.servicio?.nombre || "Servicio";

                const fecha = new Date(next.fechaHora);
                const dias = [
                    "Domingo", "Lunes", "Martes", "Miércoles",
                    "Jueves", "Viernes", "Sábado"
                ];
                const meses = [
                    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
                    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
                ];

                document.getElementById("nextFecha").textContent =
                    `${dias[fecha.getDay()]}, ${fecha.getDate()} de ${meses[fecha.getMonth()]}`;

                document.getElementById("nextHora").textContent =
                    fecha.toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                    });
            }

        }

    } catch (error) {

        console.log("Error al cargar el dashboard:", error);

        // Los valores por defecto ya están en el HTML

    }

}

cargarDashboard();

// Cerrar sesión

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", (event) => {

        event.preventDefault();

        localStorage.removeItem("usuario");

        window.location.href = "../../login/login.html";

    });

}