const form = document.querySelector("form");
const inputs = form.querySelectorAll("input[required]");
const toast = document.querySelector(".login-toast");
const submitButton = form.querySelector('button[type="submit"]');

const modalError = document.getElementById("mensajeError");
const textoError = document.getElementById("textoError");
const btnCerrarError = document.getElementById("btnCerrarError");

const roleRoutes = {
    cliente: "../cliente/dashboard-cliente/index.html",
    barbero: "../barbero/dashboard-barbero/dashboard-barbero.html"
};

let redirectTimer;

// Validaciones

const getErrorMessage = (input) => {

    if (input.validity.valueMissing) {
        return "Completa este campo.";
    }

    if (input.type === "email" && input.validity.typeMismatch) {
        return "Ingresa un correo válido.";
    }

    if (input.validity.tooShort) {
        return "La contraseña debe tener al menos 6 caracteres.";
    }

    return "Completa este campo.";
};

const updateError = (input) => {

    input.setCustomValidity("");

    const field = input.closest("div").parentElement;
    const error = field.querySelector(".error-message");
    const message = getErrorMessage(input);

    if (!input.checkValidity()) {

        input.classList.add("invalid");
        input.setCustomValidity(message);

        if (error) {
            error.textContent = message;
            error.style.display = "block";
        }

    } else {

        input.classList.remove("invalid");
        input.setCustomValidity("");

        if (error) {
            error.style.display = "none";
        }

    }

};

// Modal de error

function mostrarModalError(mensaje) {

    textoError.textContent = mensaje;

    modalError.style.display = "flex";

}

btnCerrarError.addEventListener("click", () => {

    modalError.style.display = "none";

});

// Inicio de sesión

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    let valid = true;

    inputs.forEach((input) => {

        updateError(input);

        if (!input.checkValidity()) {
            valid = false;
        }

    });

    if (!valid) return;

    const usuario = {

        email: document.getElementById("correo").value.trim().toLowerCase(),

        password: document.getElementById("password").value

    };

    try {

        const response = await fetch("http://localhost:8080/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(usuario)

        });

        // Credenciales incorrectas
        if (!response.ok) {

            mostrarModalError("Correo o contraseña incorrectos.");

            return;

        }

        // Convertimos la respuesta en un objeto JavaScript
        const data = await response.json();

        console.log(data);

        // Guardamos el usuario que viene del backend
        localStorage.setItem("usuario", JSON.stringify(data));

        // Mostrar toast de éxito
        toast.classList.add("is-visible");
        toast.setAttribute("aria-hidden", "false");

        submitButton.disabled = true;

        clearTimeout(redirectTimer);

        redirectTimer = setTimeout(() => {

            if (data.rol === "cliente") {

                window.location.href = roleRoutes.cliente;

            } else {

                window.location.href = roleRoutes.barbero;

            }

        }, 2500);

    } catch (error) {

        console.error(error);

        mostrarModalError("No fue posible conectar con el servidor.");

    }

});

// Eventos

inputs.forEach((input) => {

    input.addEventListener("input", () => updateError(input));

    input.addEventListener("blur", () => updateError(input));

});