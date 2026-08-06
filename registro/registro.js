const form = document.getElementById("formRegistro");
const fields = form.querySelectorAll("input[required]");

function mostrarModal(tipo, titulo, mensaje, redireccionar = false) {
    const modal = document.getElementById("mensajeModal");
    document.getElementById("modalTitulo").textContent = titulo;
    document.getElementById("modalTexto").textContent = mensaje;
    const icono = document.getElementById("modalIcon");
    icono.className = `modal-icon ${tipo}`;
    icono.textContent = tipo === "success" ? "✓" : "✕";
    modal.style.display = "flex";
    document.getElementById("btnAceptar").onclick = () => {
        modal.style.display = "none";
        if (redireccionar) window.location.href = "../login/login.html";
    };
}

function validarCampo(field) {
    field.setCustomValidity("");
    const value = field.value.trim();
    let message = "";
    if (field.validity.valueMissing) message = field.type === "checkbox" ? "Debes aceptar los términos y condiciones." : "Completa este campo.";
    else if (field.id === "nombre" && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúÑñ]+)+$/.test(value)) message = "Debes ingresar al menos un nombre y un apellido.";
    else if (field.id === "telefono" && !/^\d{10}$/.test(value)) message = "El teléfono debe tener exactamente 10 dígitos.";
    else if (field.type === "email" && field.validity.typeMismatch) message = "Ingresa un correo válido.";
    else if (field.id === "password" && value.length < 6) message = "La contraseña debe tener al menos 6 caracteres.";

    if (message) field.setCustomValidity(message);
    const wrapper = field.type === "checkbox" ? field.closest(".terms-field") : field.closest(".input-group").parentElement;
    const error = wrapper.querySelector(".error-message");
    field.classList.toggle("invalid", Boolean(message));
    if (error) {
        error.textContent = message;
        error.style.display = message ? "block" : "none";
    }
    return !message;
}

fields.forEach((field) => field.addEventListener("input", () => validarCampo(field)));
document.getElementById("telefono").addEventListener("input", (event) => {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
    validarCampo(event.target);
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (![...fields].every(validarCampo)) return;
    const data = new FormData(form);
    const usuario = { nombre: data.get("nombre").trim(), email: data.get("correo").trim().toLowerCase(), telefono: data.get("telefono").trim(), password: data.get("password"), rol: "cliente" };
    try {
        const response = await fetch("http://localhost:8080/usuarios", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(usuario) });
        if (response.status === 409) return mostrarModalCuentaExistente(await response.text());
        if (!response.ok) throw new Error(await response.text());
        mostrarModal("success", "¡Registro exitoso!", "Tu cuenta ha sido creada correctamente.", true);
    } catch (error) {
        mostrarModal("error", "Error", error.message || "No fue posible registrar el usuario. Inténtalo nuevamente.");
    }
});

async function handleGoogleRegister(googleResponse) {
    try {
        const response = await fetch("http://localhost:8080/auth/google", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: googleResponse.credential }) });
        if (response.status === 409) return mostrarModalCuentaExistente(await response.text());
        if (!response.ok) throw new Error(await response.text());
        const user = await response.json();
        localStorage.setItem("googleRegister", JSON.stringify({ nombre: user.nombre, email: user.email }));
        window.location.href = "registro-google.html";
    } catch (error) {
        mostrarModal("error", "Error", error.message || "No fue posible verificar la cuenta de Google.");
    }
}

function mostrarModalCuentaExistente(mensaje) {
    document.getElementById("cuentaExistenteTexto").textContent = mensaje;
    document.getElementById("cuentaExistenteModal").style.display = "flex";
}
document.getElementById("btnIrLogin").onclick = () => window.location.href = "../login/login.html";
document.getElementById("btnCancelarCuenta").onclick = () => document.getElementById("cuentaExistenteModal").style.display = "none";
