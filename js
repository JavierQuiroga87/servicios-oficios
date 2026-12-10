/* =========================================================================
   CONFIGURACIÓN GENERAL
   ========================================================================= */
// Reemplazá este número por tu WhatsApp real en formato internacional sin "+" ni espacios
// Ejemplo para Argentina: "5493875551234"
const WHATSAPP_NUMBER = "5493870000000";

// Coordenadas de Salta Capital para consultar Open-Meteo
const SALTA_COORDS = {
  latitude: -24.7859,
  longitude: -65.4117
};

// Tarifas orientativas base (ARS) por unidad (m², hora o jornada según el caso)
// Podés ajustar estos valores fácilmente desde un solo lugar
const BASE_RATES = {
  "Albañil": { unitLabel: "jornada / m² est.", rate: 28000 },
  "Pintor de Obra": { unitLabel: "m² / tramo", rate: 12000 },
  "Auxiliar Mecánico de Automotor": { unitLabel: "servicio / hora", rate: 18000 },
  "Operario de Depósito": { unitLabel: "jornada / turno", rate: 25000 }
};

/* =========================================================================
   1. MENÚ RESPONSIVO EN MÓVIL (MANIPULACIÓN DEL DOM)
   ========================================================================= */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cierra el menú automáticamente al hacer clic en cualquier enlace
  const navLinks = mainNav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* =========================================================================
   2. FILTRO DE OFICIOS POR CATEGORÍA (DATA ATTRIBUTES + DOM)
   ========================================================================= */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  if (!filterButtons.length || !serviceCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      // Actualiza el botón activo visualmente
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      // Muestra u oculta cada tarjeta según su data-category
      serviceCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedFilter === "todos" || cardCategory === selectedFilter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* =========================================================================
   3. CONSUMO DE API EXTERNA: CLIMA EN SALTA (OPEN-METEO)
   ========================================================================= */
function interpretWeatherCondition(weatherCode, rainMm, windKmh) {
  // Códigos meteorológicos estándar de Open-Meteo
  const isRainy = rainMm > 0 || (weatherCode >= 51 && weatherCode <= 99);
  const isStrongWind = windKmh >= 35;

  if (isRainy) {
    return {
      statusText: "Lluvia / humedad activa",
      recommendation:
        "Conviene priorizar trabajos bajo techo o en taller (Operario de Depósito, Auxiliar Mecánico o pintura interior) y reprogramar revoques o pintura exterior."
    };
  }

  if (isStrongWind) {
    return {
      statusText: "Viento moderado a fuerte",
      recommendation:
        "Precaución en trabajos en altura, andamios o pintura exterior; buena jornada para tareas en depósito o taller."
    };
  }

  return {
    statusText: "Condiciones favorables",
    recommendation:
      "Buen escenario para albañilería, pintura de obra, asistencia mecánica o tareas de depósito."
  };
}

function renderWeatherWidget(container, data) {
  const current = data.current;
  const temp = Math.round(current.temperature_2m);
  const wind = Math.round(current.wind_speed_10m);
  const rain = current.rain ?? 0;
  const code = current.weather_code ?? 0;

  const { statusText, recommendation } = interpretWeatherCondition(code, rain, wind);

  // Limpia el mensaje de carga y construye la vista con nodos seguros
  container.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = `Estado en Salta: ${statusText}`;

  const summary = document.createElement("p");
  summary.textContent = recommendation;
  summary.style.marginTop = "0.4rem";

  const grid = document.createElement("div");
  grid.className = "weather-grid";

  const stats = [
    { label: "Temperatura actual", value: `${temp} °C` },
    { label: "Viento", value: `${wind} km/h` },
    { label: "Precipitación", value: `${rain} mm` }
  ];

  stats.forEach((stat) => {
    const card = document.createElement("div");
    card.className = "weather-stat";

    const labelEl = document.createElement("span");
    labelEl.textContent = stat.label;

    const valueEl = document.createElement("strong");
    valueEl.textContent = stat.value;

    card.append(labelEl, valueEl);
    grid.appendChild(card);
  });

  container.append(title, summary, grid);
}

async function loadSaltaWeather() {
  const weatherContainer = document.getElementById("weather-widget");
  if (!weatherContainer) return;

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${SALTA_COORDS.latitude}` +
    `&longitude=${SALTA_COORDS.longitude}` +
    `&current=temperature_2m,rain,weather_code,wind_speed_10m` +
    `&timezone=America%2FArgentina%2FSalta`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data.current) {
      throw new Error("Respuesta incompleta de la API meteorológica");
    }

    renderWeatherWidget(weatherContainer, data);
  } catch (error) {
    console.error("Error al consultar el clima:", error);
    weatherContainer.innerHTML = "";

    const fallbackTitle = document.createElement("h3");
    fallbackTitle.textContent = "Clima no disponible en este momento";

    const fallbackText = document.createElement("p");
    fallbackText.textContent =
      "No se pudo conectar con el servicio meteorológico. Podés consultar o pedir presupuesto directamente por WhatsApp.";
    fallbackText.style.marginTop = "0.35rem";

    weatherContainer.append(fallbackTitle, fallbackText);
  }
}

/* =========================================================================
   4. COTIZADOR INTERACTIVO + ENVÍO A WHATSAPP
   ========================================================================= */
function formatARS(amount) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(amount);
}

function buildWhatsAppUrl({ name, service, units, estimateText, details }) {
  const message = [
    `Hola Javier, soy *${name}*.`,
    `Te escribo desde la web por el oficio: *${service}*.`,
    `Cantidad estimada: *${units}* (${estimateText}).`,
    `Detalle del trabajo: ${details}`
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function initQuoteCalculator() {
  const quoteForm = document.getElementById("quote-form");
  const serviceSelect = document.getElementById("service-select");
  const quoteResult = document.getElementById("quote-result");
  const selectServiceButtons = document.querySelectorAll(".select-service-btn");

  if (!quoteForm || !serviceSelect || !quoteResult) return;

  // Al tocar "Cotizar este oficio" en una tarjeta, preselecciona el oficio y baja al formulario
  selectServiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenService = btn.dataset.service;
      if (chosenService) {
        serviceSelect.value = chosenService;
        quoteForm.scrollIntoView({ behavior: "smooth", block: "start" });
        serviceSelect.focus();
      }
    });
  });

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("client-name").value.trim();
    const service = serviceSelect.value;
    const units = Number(document.getElementById("work-units").value);
    const details = document.getElementById("work-details").value.trim();

    if (!name || !service || !Number.isFinite(units) || units < 1 || !details) {
      return;
    }

    const rateInfo = BASE_RATES[service] || { unitLabel: "unidad", rate: 20000 };
    const subtotal = units * rateInfo.rate;
    // Rango orientativo (-10% a +15%) para dejar claro que requiere visita o revisión previa
    const minEstimate = Math.round(subtotal * 0.9);
    const maxEstimate = Math.round(subtotal * 1.15);
    const rangeText = `${formatARS(minEstimate)} – ${formatARS(maxEstimate)}`;

    const waUrl = buildWhatsAppUrl({
      name,
      service,
      units,
      estimateText: rangeText,
      details
    });

    // Renderiza el resultado de forma segura en el DOM
    quoteResult.innerHTML = "";
    quoteResult.hidden = false;

    const heading = document.createElement("h3");
    heading.textContent = `Estimado orientativo para ${service}: ${rangeText}`;

    const note = document.createElement("p");
    note.textContent =
      `Calculado sobre ${units} (${rateInfo.unitLabel}). Es un valor de referencia sujeto a visita técnica o revisión del trabajo en Salta.`;

    const waLink = document.createElement("a");
    waLink.href = waUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.className = "btn btn-primary";
    waLink.textContent = "Enviar consulta por WhatsApp";

    quoteResult.append(heading, note, waLink);
  });
}

/* =========================================================================
   5. INICIALIZACIÓN AL CARGAR EL DOM
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initServiceFilters();
  loadSaltaWeather();
  initQuoteCalculator();
});
