// Colores para cada estado (consistentes con el CSS)
const ESTADO_COLORS = {
  Completadas: '#2ecc71',
  Confirmadas: '#2f63ee',
  Pendientes:  '#f39c12',
  Canceladas:  '#e32727'
};

// Datos resumen de estado de citas
const citasResumen = [
  { estado: 'Completadas', cantidad: 45 },
  { estado: 'Confirmadas', cantidad: 30 },
  { estado: 'Pendientes',  cantidad: 15 },
  { estado: 'Canceladas',  cantidad: 10 }
];

// Detalle de citas por estado
const citasDetalle = {
  Completadas: [
    { cliente: 'Juan Pérez',       servicio: 'Corte de cabello', fecha: '2026-07-29', hora: '10:00', estado: 'Completada' },
    { cliente: 'María García',     servicio: 'Corte + barba',    fecha: '2026-07-29', hora: '11:30', estado: 'Completada' },
    { cliente: 'Pedro López',      servicio: 'Arreglo de barba', fecha: '2026-07-28', hora: '09:00', estado: 'Completada' },
    { cliente: 'Ana Martínez',     servicio: 'Tinte',            fecha: '2026-07-28', hora: '15:00', estado: 'Completada' },
    { cliente: 'Luis Rodríguez',   servicio: 'Corte de cabello', fecha: '2026-07-27', hora: '14:00', estado: 'Completada' },
    { cliente: 'Sofía Ramírez',    servicio: 'Corte infantil',   fecha: '2026-07-27', hora: '16:30', estado: 'Completada' },
    { cliente: 'Diego Torres',     servicio: 'Corte + barba',    fecha: '2026-07-26', hora: '10:00', estado: 'Completada' },
    { cliente: 'Valentina Ortiz',  servicio: 'Tinte',            fecha: '2026-07-26', hora: '12:00', estado: 'Completada' },
    { cliente: 'Carlos Mendoza',   servicio: 'Corte de cabello', fecha: '2026-07-25', hora: '11:00', estado: 'Completada' },
    { cliente: 'Laura Castillo',   servicio: 'Arreglo de barba', fecha: '2026-07-25', hora: '09:30', estado: 'Completada' }
  ],
  Confirmadas: [
    { cliente: 'Roberto Sánchez',  servicio: 'Corte de cabello', fecha: '2026-07-30', hora: '09:00', estado: 'Confirmada' },
    { cliente: 'Camila Fernández', servicio: 'Corte + barba',    fecha: '2026-07-30', hora: '10:30', estado: 'Confirmada' },
    { cliente: 'Andrés Gómez',     servicio: 'Corte de cabello', fecha: '2026-07-30', hora: '14:00', estado: 'Confirmada' },
    { cliente: 'Mónica Ruiz',      servicio: 'Tinte',            fecha: '2026-07-31', hora: '11:00', estado: 'Confirmada' },
    { cliente: 'Jorge Herrera',    servicio: 'Corte + barba',    fecha: '2026-07-31', hora: '15:30', estado: 'Confirmada' },
    { cliente: 'Patricia Vargas',  servicio: 'Corte de cabello', fecha: '2026-07-31', hora: '16:00', estado: 'Confirmada' }
  ],
  Pendientes: [
    { cliente: 'Fernando Díaz',    servicio: 'Corte de cabello', fecha: '2026-08-01', hora: '10:00', estado: 'Pendiente' },
    { cliente: 'Gabriela Morales', servicio: 'Corte infantil',   fecha: '2026-08-01', hora: '11:30', estado: 'Pendiente' },
    { cliente: 'Héctor Rojas',     servicio: 'Corte + barba',    fecha: '2026-08-02', hora: '09:00', estado: 'Pendiente' },
    { cliente: 'Daniela Peña',     servicio: 'Arreglo de barba', fecha: '2026-08-02', hora: '14:00', estado: 'Pendiente' },
    { cliente: 'Ricardo Flores',   servicio: 'Corte de cabello', fecha: '2026-08-03', hora: '16:00', estado: 'Pendiente' }
  ],
  Canceladas: [
    { cliente: 'Miguel Ángel',     servicio: 'Corte de cabello', fecha: '2026-07-28', hora: '14:00', estado: 'Cancelada' },
    { cliente: 'Elena Castillo',   servicio: 'Corte + barba',    fecha: '2026-07-29', hora: '09:00', estado: 'Cancelada' },
    { cliente: 'Oscar Navarro',    servicio: 'Tinte',            fecha: '2026-07-27', hora: '11:00', estado: 'Cancelada' },
    { cliente: 'Isabel Romero',    servicio: 'Corte de cabello', fecha: '2026-07-30', hora: '08:00', estado: 'Cancelada' },
    { cliente: 'Adrián Vega',      servicio: 'Arreglo de barba', fecha: '2026-07-26', hora: '10:00', estado: 'Cancelada' }
  ]
};

// Datos de servicios más solicitados
const serviciosData = [
  { servicio: 'Corte de cabello', cantidad: 25 },
  { servicio: 'Corte + barba',    cantidad: 18 },
  { servicio: 'Arreglo de barba', cantidad: 12 },
  { servicio: 'Tinte',            cantidad: 8  },
  { servicio: 'Corte infantil',   cantidad: 5  }
];

// Detalle de clientes por servicio
const serviciosDetalle = {
  'Corte de cabello': [
    { cliente: 'Juan Pérez',       fecha: '2026-07-29', hora: '10:00', estado: 'Completada' },
    { cliente: 'Luis Rodríguez',   fecha: '2026-07-27', hora: '14:00', estado: 'Completada' },
    { cliente: 'Carlos Mendoza',   fecha: '2026-07-25', hora: '11:00', estado: 'Completada' },
    { cliente: 'Roberto Sánchez',  fecha: '2026-07-30', hora: '09:00', estado: 'Confirmada' },
    { cliente: 'Andrés Gómez',     fecha: '2026-07-30', hora: '14:00', estado: 'Confirmada' },
    { cliente: 'Patricia Vargas',  fecha: '2026-07-31', hora: '16:00', estado: 'Confirmada' },
    { cliente: 'Fernando Díaz',    fecha: '2026-08-01', hora: '10:00', estado: 'Pendiente' },
    { cliente: 'Ricardo Flores',   fecha: '2026-08-03', hora: '16:00', estado: 'Pendiente' },
    { cliente: 'Miguel Ángel',     fecha: '2026-07-28', hora: '14:00', estado: 'Cancelada' },
    { cliente: 'Isabel Romero',    fecha: '2026-07-30', hora: '08:00', estado: 'Cancelada' },
    { cliente: 'Mónica Ruiz',      fecha: '2026-07-31', hora: '11:00', estado: 'Confirmada' },
    { cliente: 'Jorge Herrera',    fecha: '2026-07-31', hora: '15:30', estado: 'Confirmada' }
  ],
  'Corte + barba': [
    { cliente: 'María García',     fecha: '2026-07-29', hora: '11:30', estado: 'Completada' },
    { cliente: 'Diego Torres',     fecha: '2026-07-26', hora: '10:00', estado: 'Completada' },
    { cliente: 'Camila Fernández', fecha: '2026-07-30', hora: '10:30', estado: 'Confirmada' },
    { cliente: 'Héctor Rojas',     fecha: '2026-08-02', hora: '09:00', estado: 'Pendiente' },
    { cliente: 'Elena Castillo',   fecha: '2026-07-29', hora: '09:00', estado: 'Cancelada' },
    { cliente: 'Jorge Herrera',    fecha: '2026-07-31', hora: '15:30', estado: 'Confirmada' }
  ],
  'Arreglo de barba': [
    { cliente: 'Pedro López',      fecha: '2026-07-28', hora: '09:00', estado: 'Completada' },
    { cliente: 'Laura Castillo',   fecha: '2026-07-25', hora: '09:30', estado: 'Completada' },
    { cliente: 'Daniela Peña',     fecha: '2026-08-02', hora: '14:00', estado: 'Pendiente' },
    { cliente: 'Adrián Vega',      fecha: '2026-07-26', hora: '10:00', estado: 'Cancelada' }
  ],
  'Tinte': [
    { cliente: 'Ana Martínez',     fecha: '2026-07-28', hora: '15:00', estado: 'Completada' },
    { cliente: 'Valentina Ortiz',  fecha: '2026-07-26', hora: '12:00', estado: 'Completada' },
    { cliente: 'Mónica Ruiz',      fecha: '2026-07-31', hora: '11:00', estado: 'Confirmada' },
    { cliente: 'Oscar Navarro',    fecha: '2026-07-27', hora: '11:00', estado: 'Cancelada' }
  ],
  'Corte infantil': [
    { cliente: 'Sofía Ramírez',    fecha: '2026-07-27', hora: '16:30', estado: 'Completada' },
    { cliente: 'Gabriela Morales', fecha: '2026-08-01', hora: '11:30', estado: 'Pendiente' }
  ]
};

// Período consultado simulado
const PERIODO_DESDE = '2026-07-25';
const PERIODO_HASTA = '2026-08-03';

/* ──────────────── Referencias DOM ──────────────── */
const donutCanvas  = document.getElementById('donutChart');
const barCanvas    = document.getElementById('barChart');
const donutCtx     = donutCanvas.getContext('2d');
const barCtx       = barCanvas.getContext('2d');

const drawerPanel      = document.getElementById('drawerPanel');
const drawerOverlay    = document.getElementById('drawerOverlay');
const drawerTitle      = document.getElementById('drawerTitle');
const drawerBody       = document.getElementById('drawerBody');
const drawerCloseBtn   = document.getElementById('drawerCloseBtn');
const drawerCloseAction = document.getElementById('drawerCloseAction');

const donutLegendItems = document.querySelectorAll('.legend-item');
const rankingItems     = document.querySelectorAll('.ranking-item');
const filterForm       = document.getElementById('filterForm');

/* ──────────────── Utilidades ──────────────── */
function getTotalCitas() {
  return citasResumen.reduce((sum, c) => sum + c.cantidad, 0);
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const opts = { year: 'numeric', month: 'long', day: 'numeric' };
  return d.toLocaleDateString('es-ES', opts);
}

function getEstadoBadgeClass(estado) {
  const map = {
    'Completada':  'badge-completada',
    'Completadas': 'badge-completadas',
    'Confirmada':  'badge-confirmada',
    'Confirmadas': 'badge-confirmadas',
    'Pendiente':   'badge-pendiente',
    'Pendientes':  'badge-pendientes',
    'Cancelada':   'badge-cancelada',
    'Canceladas':  'badge-canceladas'
  };
  return map[estado] || '';
}

/* ──────────────── Donut Chart ──────────────── */
function drawDonutChart() {
  const canvas = donutCanvas;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;

  canvas.width  = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width  = w + 'px';
  canvas.style.height = h + 'px';

  const ctx = donutCtx;
  ctx.scale(dpr, dpr);

  const centerX = w / 2;
  const centerY = h / 2;
  const outerRadius = Math.min(w, h) / 2 - 10;
  const innerRadius = outerRadius * 0.58;

  ctx.clearRect(0, 0, w, h);

  const total = getTotalCitas();
  if (total === 0) return;

  let startAngle = -Math.PI / 2;

  citasResumen.forEach((item) => {
    const sliceAngle = (item.cantidad / total) * Math.PI * 2;
    const endAngle = startAngle + sliceAngle;

    // Draw segment
    ctx.beginPath();
    ctx.arc(centerX, centerY, outerRadius, startAngle, endAngle);
    ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
    ctx.closePath();

    ctx.fillStyle = ESTADO_COLORS[item.estado];
    ctx.fill();

    // White gap between segments
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    // Draw percentage label in the middle of each segment
    const midAngle = startAngle + sliceAngle / 2;
    const labelRadius = (outerRadius + innerRadius) / 2;
    const labelX = centerX + Math.cos(midAngle) * labelRadius;
    const labelY = centerY + Math.sin(midAngle) * labelRadius;

    const pct = Math.round((item.cantidad / total) * 100);
    if (pct >= 5) {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px "Segoe UI", Tahoma, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pct + '%', labelX, labelY);
      ctx.restore();
    }

    startAngle = endAngle;
  });

  // Inner circle (center hole)
  ctx.beginPath();
  ctx.arc(centerX, centerY, innerRadius - 2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Total text in center
  ctx.save();
  ctx.fillStyle = '#17388f';
  ctx.font = 'bold 22px "Segoe UI", Tahoma, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total, centerX, centerY - 6);
  ctx.font = '10px "Segoe UI", Tahoma, sans-serif';
  ctx.fillStyle = '#5f6f90';
  ctx.fillText('Total', centerX, centerY + 16);
  ctx.restore();
}

/* ──────────────── Bar Chart ──────────────── */
function drawBarChart() {
  const canvas = barCanvas;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;

  canvas.width  = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width  = w + 'px';
  canvas.style.height = h + 'px';

  const ctx = barCtx;
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, w, h);

  const maxVal = Math.max(...serviciosData.map(s => s.cantidad));
  const padding = { top: 20, bottom: 32, left: 10, right: 10 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const barCount = serviciosData.length;
  const barGap = 10;
  const barWidth = Math.min((chartW - (barCount - 1) * barGap) / barCount, 48);

  // Center bars horizontally
  const totalBarsWidth = barCount * barWidth + (barCount - 1) * barGap;
  const offsetX = padding.left + (chartW - totalBarsWidth) / 2;

  serviciosData.forEach((item, i) => {
    const barHeight = (item.cantidad / maxVal) * chartH;
    const x = offsetX + i * (barWidth + barGap);
    const y = padding.top + chartH - barHeight;

    // Bar gradient
    const gradient = ctx.createLinearGradient(x, y, x, padding.top + chartH);
    gradient.addColorStop(0, '#2f63ee');
    gradient.addColorStop(1, '#17388f');
    ctx.fillStyle = gradient;

    // Rounded top corners
    const radius = 4;
    ctx.beginPath();
    ctx.moveTo(x, padding.top + chartH);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.lineTo(x + barWidth - radius, y);
    ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
    ctx.lineTo(x + barWidth, padding.top + chartH);
    ctx.closePath();
    ctx.fill();

    // Value on top
    ctx.save();
    ctx.fillStyle = '#071b54';
    ctx.font = 'bold 11px "Segoe UI", Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(item.cantidad, x + barWidth / 2, y - 4);
    ctx.restore();

    // Label below
    ctx.save();
    ctx.fillStyle = '#5f6f90';
    ctx.font = '10px "Segoe UI", Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const label = item.servicio.length > 12
      ? item.servicio.substring(0, 11) + '…'
      : item.servicio;
    ctx.fillText(label, x + barWidth / 2, padding.top + chartH + 6);
    ctx.restore();
  });
}

/* ──────────────── Donut click detection ──────────────── */
donutCanvas.addEventListener('click', function (e) {
  const rect = this.getBoundingClientRect();
  const scaleX = rect.width / this.width;
  const scaleY = rect.height / this.height;
  const mx = (e.clientX - rect.left) / scaleX;
  const my = (e.clientY - rect.top) / scaleY;

  const w = rect.width;
  const h = rect.height;
  const centerX = w / 2;
  const centerY = h / 2;
  const outerRadius = Math.min(w, h) / 2 - 10;
  const innerRadius = outerRadius * 0.58;

  const dx = mx - centerX;
  const dy = my - centerY;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // Check if click is within the donut ring
  if (distance < innerRadius || distance > outerRadius) return;

  let angle = Math.atan2(dy, dx);
  // Normalize to [0, 2π)
  if (angle < 0) angle += Math.PI * 2;

  // Adjust for start angle (-π/2)
  let adjustedAngle = angle + Math.PI / 2;
  if (adjustedAngle >= Math.PI * 2) adjustedAngle -= Math.PI * 2;

  const total = getTotalCitas();
  let accumulated = 0;

  for (const item of citasResumen) {
    const sliceAngle = (item.cantidad / total) * Math.PI * 2;
    if (adjustedAngle >= accumulated && adjustedAngle < accumulated + sliceAngle) {
      openDrawerCitas(item.estado);
      return;
    }
    accumulated += sliceAngle;
  }
});

/* ──────────────── Bar click detection ──────────────── */
barCanvas.addEventListener('click', function (e) {
  const rect = this.getBoundingClientRect();
  const scaleX = rect.width / this.width;
  const scaleY = rect.height / this.height;
  const mx = (e.clientX - rect.left) / scaleX;
  const my = (e.clientY - rect.top) / scaleY;

  const w = rect.width;
  const h = rect.height;
  const padding = { top: 20, bottom: 32, left: 10, right: 10 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const barCount = serviciosData.length;
  const barGap = 10;
  const barWidth = Math.min((chartW - (barCount - 1) * barGap) / barCount, 48);
  const totalBarsWidth = barCount * barWidth + (barCount - 1) * barGap;
  const offsetX = padding.left + (chartW - totalBarsWidth) / 2;

  serviciosData.forEach((item, i) => {
    const x = offsetX + i * (barWidth + barGap);
    const y = padding.top + chartH - (item.cantidad / Math.max(...serviciosData.map(s => s.cantidad))) * chartH;

    if (mx >= x && mx <= x + barWidth && my >= y && my <= padding.top + chartH) {
      openDrawerServicio(item.servicio);
    }
  });
});

/* ──────────────── Legend click ──────────────── */
donutLegendItems.forEach(item => {
  item.addEventListener('click', function () {
    const estado = this.dataset.estado;
    openDrawerCitas(estado);
  });
});

/* ──────────────── Ranking click ──────────────── */
rankingItems.forEach(item => {
  item.addEventListener('click', function () {
    const servicio = this.dataset.servicio;
    openDrawerServicio(servicio);
  });
});

/* ──────────────── Drawer functions ──────────────── */

function openDrawerCitas(estado) {
  const data = citasResumen.find(c => c.estado === estado);
  if (!data) return;

  const total = getTotalCitas();
  const pct = total > 0 ? Math.round((data.cantidad / total) * 100) : 0;
  const detalles = citasDetalle[estado] || [];

  drawerTitle.textContent = `Estado: ${estado}`;

  let html = `
    <div class="drawer-summary">
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Estado</span>
        <span class="drawer-summary-value">${estado}</span>
      </div>
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Cantidad</span>
        <span class="drawer-summary-value">${data.cantidad} citas</span>
      </div>
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Porcentaje</span>
        <span class="drawer-summary-value">${pct}%</span>
      </div>
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Período</span>
        <span class="drawer-summary-value">${formatDate(PERIODO_DESDE)} – ${formatDate(PERIODO_HASTA)}</span>
      </div>
    </div>
  `;

  if (detalles.length === 0) {
    html += `<p class="drawer-empty">No hay citas registradas para este estado.</p>`;
  } else {
    html += `<p class="drawer-list-title">Citas (${detalles.length})</p>`;
    html += `<div class="drawer-list">`;

    detalles.forEach(c => {
      const badgeClass = getEstadoBadgeClass(c.estado);
      html += `
        <div class="drawer-list-item">
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Cliente</span>
            <span class="drawer-list-item-value">${c.cliente}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Servicio</span>
            <span class="drawer-list-item-value">${c.servicio}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Fecha</span>
            <span class="drawer-list-item-value">${formatDate(c.fecha)}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Hora</span>
            <span class="drawer-list-item-value">${c.hora}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Estado</span>
            <span class="drawer-list-item-value">
              <span class="drawer-list-item-badge ${badgeClass}">${c.estado}</span>
            </span>
          </div>
        </div>
      `;
    });

    html += `</div>`;
  }

  drawerBody.innerHTML = html;
  openDrawer();
}

function openDrawerServicio(servicio) {
  const data = serviciosData.find(s => s.servicio === servicio);
  if (!data) return;

  const detalles = serviciosDetalle[servicio] || [];

  drawerTitle.textContent = `Servicio: ${servicio}`;

  let html = `
    <div class="drawer-summary">
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Servicio</span>
        <span class="drawer-summary-value">${servicio}</span>
      </div>
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Veces solicitado</span>
        <span class="drawer-summary-value">${data.cantidad}</span>
      </div>
      <div class="drawer-summary-item">
        <span class="drawer-summary-label">Período</span>
        <span class="drawer-summary-value">${formatDate(PERIODO_DESDE)} – ${formatDate(PERIODO_HASTA)}</span>
      </div>
    </div>
  `;

  if (detalles.length === 0) {
    html += `<p class="drawer-empty">No hay clientes registrados para este servicio.</p>`;
  } else {
    html += `<p class="drawer-list-title">Clientes (${detalles.length})</p>`;
    html += `<div class="drawer-list">`;

    detalles.forEach(c => {
      const badgeClass = getEstadoBadgeClass(c.estado);
      html += `
        <div class="drawer-list-item">
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Cliente</span>
            <span class="drawer-list-item-value">${c.cliente}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Fecha</span>
            <span class="drawer-list-item-value">${formatDate(c.fecha)}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Hora</span>
            <span class="drawer-list-item-value">${c.hora}</span>
          </div>
          <div class="drawer-list-item-row">
            <span class="drawer-list-item-label">Estado</span>
            <span class="drawer-list-item-value">
              <span class="drawer-list-item-badge ${badgeClass}">${c.estado}</span>
            </span>
          </div>
        </div>
      `;
    });

    html += `</div>`;
  }

  drawerBody.innerHTML = html;
  openDrawer();
}

function openDrawer() {
  drawerPanel.classList.add('active');
  drawerOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawerPanel.classList.remove('active');
  drawerOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ──────────────── Drawer close events ──────────────── */
drawerCloseBtn.addEventListener('click', closeDrawer);
drawerCloseAction.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

// Cerrar con tecla Escape
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && drawerPanel.classList.contains('active')) {
    closeDrawer();
  }
});

/* ──────────────── Filter form ──────────────── */
filterForm.addEventListener('submit', function (e) {
  e.preventDefault();
  // Simulación: solo se actualiza el período visual
  const desde = document.getElementById('fechaDesde').value;
  const hasta = document.getElementById('fechaHasta').value;
  if (desde && hasta) {
    const periodEls = document.querySelectorAll('.chart-period');
    periodEls.forEach(el => {
      el.textContent = `${formatDate(desde)} – ${formatDate(hasta)}`;
    });
  }
});

/* ──────────────── Inicializar legend values ──────────────── */
citasResumen.forEach(item => {
  const id = item.estado.toLowerCase() + 'Count';
  const el = document.getElementById(id);
  if (el) el.textContent = item.cantidad;
});

/* ──────────────── Responsive redraw ──────────────── */
let resizeTimeout;
function handleResize() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    drawDonutChart();
    drawBarChart();
  }, 150);
}

window.addEventListener('resize', handleResize);

/* ──────────────── Inicialización ──────────────── */
document.addEventListener('DOMContentLoaded', function () {
  // Set default date values
  const desdeInput = document.getElementById('fechaDesde');
  const hastaInput = document.getElementById('fechaHasta');
  if (desdeInput) desdeInput.value = PERIODO_DESDE;
  if (hastaInput) hastaInput.value = PERIODO_HASTA;

  // Draw charts after a small delay to ensure layout is computed
  requestAnimationFrame(() => {
    drawDonutChart();
    drawBarChart();
  });
});