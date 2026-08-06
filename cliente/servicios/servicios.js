const servicesContainer = document.getElementById("services-container");

const profileNameNode = document.getElementById("profile-user-name");
const logoutButton = document.getElementById("logoutButton");

function cargarUsuario() {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (usuario && profileNameNode) {
        profileNameNode.textContent = usuario.nombre;
    }

}

async function cargarServicios() {

    try {

        const response = await fetch("http://localhost:8080/servicios");

        if (!response.ok) {
            throw new Error("No fue posible obtener los servicios.");
        }

        const servicios = await response.json();

        servicesContainer.innerHTML = "";

        servicios.forEach(servicio => {

            servicesContainer.innerHTML += `
                <article class="service-card">

                    <span class="service-icon"></span>

                    <h2>${servicio.nombre}</h2>

                    <p>${servicio.descripcion}</p>

                    <div class="service-duration">

                        <span class="clock-icon"></span>

                        <span>${servicio.duracion} minutos</span>

                    </div>

                    <div class="service-price">

                        <strong>$${Number(servicio.precio).toLocaleString("es-CO")} COP</strong>

                    </div>

                    <a class="service-cta"
                        href="../agendar/agendar.html?id=${servicio.id}">
                        Agendar
                    </a>

                </article>
            `;

        });

    } catch (error) {

        console.error(error);

        servicesContainer.innerHTML = `
            <p style="color:white;">
                No fue posible cargar los servicios.
            </p>
        `;

    }

}

if(logoutButton){

    logoutButton.addEventListener("click", ()=>{

        localStorage.removeItem("usuario");

        window.location.href="../../login/login.html";

    });

}

cargarUsuario();
cargarServicios();