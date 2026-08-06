const catalogUrl = "agendar-data.json";
const emptyCatalog = {
  services: [],
  barbers: [],
  hours: [],
};

let services = [];
let barbers = [];
let hours = [];
let selectedHour = "";

const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch (error) {
    return fallback;
  }
};

const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getCurrentUserName = () => {
  const userEmail = localStorage.getItem("barberAppUserEmail");
  const savedUsers = readJson("barberAppUsers", {});
  const defaultName = "Usuario";

  if (!userEmail) return defaultName;

  const savedUser = savedUsers[userEmail];
  if (savedUser && savedUser.nombre) return savedUser.nombre;

  const candidate = userEmail
    .split("@")[0]
    .replaceAll(".", " ")
    .replaceAll("_", " ");

  return (
    candidate
      .split(" ")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ") || defaultName
  );
};

const normalizeItems = (items) => {
  if (!Array.isArray(items)) return [];

  return items
    .map((item, index) => {
      if (typeof item === "string") {
        return {
          id: item.toLowerCase().replaceAll(" ", "-"),
          name: item,
          active: true,
        };
      }

      const name = item.name || item.nombre || item.servicio || item.barbero;
      return {
        id: item.id || String(index),
        name,
        active: item.active ?? item.activo ?? true,
      };
    })
    .filter((item) => item.name && item.active);
};

const normalizeHours = (items) => {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => typeof item === "string" && item.trim());
};

const loadCatalog = async () => {
  const storedServices = readJson("barberAppServices", readJson("barberAppServicios", null));
  const storedBarbers = readJson("barberAppBarbers", readJson("barberAppBarberos", null));
  const storedHours = readJson("barberAppHours", readJson("barberAppHorarios", null));

  try {
    const response = await fetch(catalogUrl);
    const fileCatalog = response.ok ? await response.json() : emptyCatalog;

    return {
      services: storedServices || fileCatalog.services || emptyCatalog.services,
      barbers: storedBarbers || fileCatalog.barbers || emptyCatalog.barbers,
      hours: storedHours || fileCatalog.hours || emptyCatalog.hours,
    };
  } catch (error) {
    return {
      services: storedServices || emptyCatalog.services,
      barbers: storedBarbers || emptyCatalog.barbers,
      hours: storedHours || emptyCatalog.hours,
    };
  }
};

const form = document.getElementById("booking-form");
const serviceSelect = document.getElementById("service");
const barberSelect = document.getElementById("barber");
const dateInput = document.getElementById("date");
const notesInput = document.getElementById("notes");
const timeOptions = document.getElementById("time-options");
const message = document.getElementById("form-message");
const profileNameNode = document.getElementById("profile-user-name");
const logoutButton = document.querySelector(".logout-button");

const setMessage = (text, type = "") => {
  message.textContent = text;
  message.className = `form-message ${type}`.trim();
};

const fillSelect = (select, items, placeholder) => {
  select.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = placeholder;
  select.appendChild(placeholderOption);

  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    select.appendChild(option);
  });
};

const getAppointments = () => readJson("barberAppAppointments", []);

const isHourBooked = (hour) => {
  const appointments = getAppointments();
  return appointments.some(
    (appointment) =>
      appointment.date === dateInput.value &&
      appointment.hour === hour &&
      appointment.barberId === barberSelect.value &&
      appointment.status !== "Cancelada"
  );
};

const renderHours = () => {
  timeOptions.innerHTML = "";

  if (hours.length === 0) {
    setMessage("No hay horarios disponibles para agendar.", "error");
    return;
  }

  hours.forEach((hour) => {
    const button = document.createElement("button");
    button.className = "time-option";
    button.type = "button";
    button.textContent = hour;
    button.disabled =
      !serviceSelect.value ||
      !barberSelect.value ||
      !dateInput.value ||
      isHourBooked(hour);

    if (hour === selectedHour) button.classList.add("selected");

    button.addEventListener("click", () => {
      selectedHour = hour;
      setMessage("");
      renderHours();
    });

    timeOptions.appendChild(button);
  });
};

const setMinimumDate = () => {
  const today = new Date();
  const timezoneOffset = today.getTimezoneOffset() * 60000;
  dateInput.min = new Date(today.getTime() - timezoneOffset)
    .toISOString()
    .split("T")[0];
};

const resetSelectedHour = () => {
  selectedHour = "";
  renderHours();
};

const getSelectedItem = (items, id) => items.find((item) => item.id === id);

const initializePage = async () => {
  const catalog = await loadCatalog();
  services = normalizeItems(catalog.services);
  barbers = normalizeItems(catalog.barbers);
  hours = normalizeHours(catalog.hours);

  if (profileNameNode) profileNameNode.textContent = getCurrentUserName();
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("barberAppUserEmail");
      localStorage.removeItem("barberAppUserRole");
    });
  }

  fillSelect(serviceSelect, services, "Selecciona un servicio");
  fillSelect(barberSelect, barbers, "Selecciona un barbero");
  setMinimumDate();
  renderHours();

  if (services.length === 0 || barbers.length === 0) {
    setMessage("No hay servicios o barberos activos para agendar.", "error");
  }
};

serviceSelect.addEventListener("change", resetSelectedHour);
barberSelect.addEventListener("change", resetSelectedHour);
dateInput.addEventListener("change", resetSelectedHour);

form.addEventListener("reset", () => {
  selectedHour = "";
  setMessage("");
  window.setTimeout(renderHours, 0);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!serviceSelect.value || !barberSelect.value || !dateInput.value || !selectedHour) {
    setMessage("Completa servicio, barbero, fecha y hora para confirmar la cita.", "error");
    return;
  }

  if (dateInput.value < dateInput.min) {
    setMessage("Selecciona una fecha disponible a partir de hoy.", "error");
    return;
  }

  if (isHourBooked(selectedHour)) {
    setMessage("Ese horario ya no esta disponible. Elige otra hora.", "error");
    resetSelectedHour();
    return;
  }

  const service = getSelectedItem(services, serviceSelect.value);
  const barber = getSelectedItem(barbers, barberSelect.value);

  if (!service || !barber) {
    setMessage("No fue posible validar el servicio o barbero seleccionado.", "error");
    return;
  }

  const appointments = getAppointments();
  const appointment = {
    id: `cita-${Date.now()}`,
    userEmail: localStorage.getItem("barberAppUserEmail") || "",
    serviceId: service.id,
    serviceName: service.name,
    barberId: barber.id,
    barberName: barber.name,
    date: dateInput.value,
    hour: selectedHour,
    notes: notesInput.value.trim(),
    status: "Confirmada",
    createdAt: new Date().toISOString(),
  };

  appointments.push(appointment);
  writeJson("barberAppAppointments", appointments);
  writeJson("barberAppCitas", appointments);

  form.reset();
  selectedHour = "";
  renderHours();
  setMessage("Cita confirmada correctamente.", "success");
});

initializePage();
