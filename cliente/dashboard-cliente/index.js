// Obtener usuario almacenado

const usuario = JSON.parse(localStorage.getItem("usuario"));

// Validar sesión

if (!usuario) {

    window.location.href = "../../login/login.html";

}

// Mostrar nombre del usuario

const profileNameNode = document.getElementById("profile-user-name");

const welcomeNameNode = document.getElementById("welcome-user-name");

profileNameNode.textContent = usuario.nombre;

welcomeNameNode.textContent = usuario.nombre;

// Cerrar sesión

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", (event) => {

    event.preventDefault();

    localStorage.removeItem("usuario");

    window.location.href = "../../login/login.html";

});

// Cargar la próxima cita desde Spring Boot.
