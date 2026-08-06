const form = document.getElementById("formRegistroGoogle");
const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");
const telefonoInput = document.getElementById("telefono");
const passwordInput = document.getElementById("password");
const datosGoogle = JSON.parse(localStorage.getItem("googleRegister"));

if (!datosGoogle?.nombre || !datosGoogle?.email) window.location.href = "registro.html";
else {
    nombreInput.value = datosGoogle.nombre;
    correoInput.value = datosGoogle.email;
}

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
        if (redireccionar) {
            localStorage.removeItem("googleRegister");
            window.location.href = "../login/login.html";
        }
    };
}

telefonoInput.addEventListener("input", () => telefonoInput.value = telefonoInput.value.replace(/\D/g, "").slice(0, 10));

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!/^\d{10}$/.test(telefonoInput.value)) return mostrarModal("error", "Error", "El teléfono debe tener exactamente 10 dígitos.");
    if (passwordInput.value.length < 6) return mostrarModal("error", "Error", "La contraseña debe tener al menos 6 caracteres.");
    const usuario = { nombre: datosGoogle.nombre, email: datosGoogle.email, telefono: telefonoInput.value, password: passwordInput.value, rol: "cliente" };
    try {
        const response = await fetch("http://localhost:8080/usuarios", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(usuario) });
        if (response.status === 409) return mostrarModalCuentaExistente(await response.text());
        if (!response.ok) throw new Error(await response.text());
        mostrarModal("success", "¡Registro exitoso!", "Tu cuenta fue creada correctamente.", true);
    } catch (error) {
        mostrarModal("error", "Error", error.message || "No fue posible completar el registro.");
    }
});

function mostrarModalCuentaExistente(mensaje) {
    document.getElementById("cuentaExistenteTexto").textContent = mensaje;
    document.getElementById("cuentaExistenteModal").style.display = "flex";
}
document.getElementById("btnIrLogin").onclick = () => window.location.href = "../login/login.html";
document.getElementById("btnCancelarCuenta").onclick = () => document.getElementById("cuentaExistenteModal").style.display = "none";
