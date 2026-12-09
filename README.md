# servicios-oficios
Cotizacion de Oficios para Trabajos Particulares o para empresas

servicios-oficios/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js

<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta
    name="description"
    content="Servicios integrales de Albañilería, Pintura de Obra, Auxiliar Mecánico Automotor y Operario de Depósito en Salta."
  />
  <title>Javier Quiroga | Servicios de Oficios y Mantenimiento</title>

  <!-- Fuente limpia y profesional desde Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
    rel="stylesheet"
  />

  <!-- Hoja de estilos principal (ruta relativa para GitHub Pages) -->
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body>
  <!-- =====================================================================
       1. ENCABEZADO Y NAVEGACIÓN PRINCIPAL (Flexbox en CSS)
       ===================================================================== -->
  <header class="site-header">
    <div class="container header-content">
      <a href="#inicio" class="logo" aria-label="Ir al inicio">
        <span class="logo-accent">JQ</span> Servicios &amp; Oficios
      </a>

      <!-- Botón hamburguesa para vista móvil (controlado con JS) -->
      <button
        type="button"
        class="menu-toggle"
        id="menu-toggle"
        aria-expanded="false"
        aria-controls="main-nav"
      >
        ☰ Menú
      </button>

      <nav id="main-nav" class="main-nav" aria-label="Navegación principal">
        <ul class="nav-list">
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#clima-laboral">Disponibilidad &amp; Clima</a></li>
          <li><a href="#cotizador">Cotizador</a></li>
          <li><a href="#contacto" class="btn-nav">Contactar</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <!-- =====================================================================
       2. CONTENIDO PRINCIPAL
       ===================================================================== -->
  <main id="inicio">
    <!-- SECCIÓN HERO / PRESENTACIÓN -->
    <section class="hero">
      <div class="container hero-content">
        <p class="hero-badge">Salta Capital y alrededores • Trabajo responsable</p>
        <h1>Soluciones prácticas en construcción, automotor y logística</h1>
        <p class="hero-description">
          Ofrezco servicios con experiencia comprobable en obra, taller y depósito.
          Cumplimiento de plazos, prolijidad y atención personalizada para particulares y empresas.
        </p>
        <div class="hero-actions">
          <a href="#cotizador" class="btn btn-primary">Pedir presupuesto rápido</a>
          <a href="#servicios" class="btn btn-secondary">Ver los 4 rubros</a>
        </div>
      </div>
    </section>

    <!-- SECCIÓN DE SERVICIOS / LOS 4 OFICIOS (CSS Grid + Filtro con JS) -->
    <section id="servicios" class="section">
      <div class="container">
        <header class="section-header">
          <h2>Mis Servicios de Oficio</h2>
          <p>Filtrá por rubro o explorá todas las tareas que realizo.</p>
        </header>

        <!-- Barra de filtros interactiva (manipulación del DOM en app.js) -->
        <div class="filter-bar" role="group" aria-label="Filtrar servicios por categoría">
          <button type="button" class="filter-btn active" data-filter="todos">Todos</button>
          <button type="button" class="filter-btn" data-filter="construccion">Construcción</button>
          <button type="button" class="filter-btn" data-filter="automotor">Automotor</button>
          <button type="button" class="filter-btn" data-filter="logistica">Depósito y Logística</button>
        </div>

        <!-- Grilla de 4 tarjetas semánticas (<article>) -->
        <div class="services-grid" id="services-grid">
          <!-- OFICIO 1: ALBAÑIL -->
          <article class="service-card" data-category="construccion">
            <div class="card-tag">Construcción</div>
            <h3>Albañil</h3>
            <p>
              Ejecución de tareas generales de albañilería para reformas, ampliaciones y mantenimiento edilicio.
            </p>
            <ul class="task-list">
              <li>Levantamiento de muros, revoques gruesos y finos</li>
              <li>Contrapisos, carpetas y colocación de cerámicos</li>
              <li>Reparación de filtraciones, humedades y grietas</li>
            </ul>
            <button
              type="button"
              class="btn-card select-service-btn"
              data-service="Albañil"
            >
              Cotizar este oficio
            </button>
          </article>

          <!-- OFICIO 2: PINTOR DE OBRA -->
          <article class="service-card" data-category="construccion">
            <div class="card-tag">Terminaciones</div>
            <h3>Pintor de Obra</h3>
            <p>
              Preparación de superficies y aplicación prolija de recubrimientos en interiores y exteriores.
            </p>
            <ul class="task-list">
              <li>Lijado, enduido, fijador y sellado de paredes</li>
              <li>Aplicación de látex interior/exterior y esmalte sintético</li>
              <li>Barnizado y protección de aberturas de madera y rejas</li>
            </ul>
            <button
              type="button"
              class="btn-card select-service-btn"
              data-service="Pintor de Obra"
            >
              Cotizar este oficio
            </button>
          </article>

          <!-- OFICIO 3: AUXILIAR MECÁNICO DE AUTOMOTOR -->
          <article class="service-card" data-category="automotor">
            <div class="card-tag">Mecánica</div>
            <h3>Auxiliar Mecánico de Automotor</h3>
            <p>
              Mantenimiento preventivo y asistencia en mecánica ligera y electricidad básica del automotor.
            </p>
            <ul class="task-list">
              <li>Cambio de aceite, filtros de aire, combustible y habitáculo</li>
              <li>Revisión de frenos, tren delantero y fluidos</li>
              <li>Control de batería, luces y electricidad básica</li>
            </ul>
            <button
              type="button"
              class="btn-card select-service-btn"
              data-service="Auxiliar Mecánico de Automotor"
            >
              Cotizar este oficio
            </button>
          </article>

          <!-- OFICIO 4: OPERARIO DE DEPÓSITO -->
          <article class="service-card" data-category="logistica">
            <div class="card-tag">Logística</div>
            <h3>Operario de Depósito</h3>
            <p>
              Orden, control y movimiento seguro de mercadería e insumos en depósitos y plantas.
            </p>
            <ul class="task-list">
              <li>Control de stock, inventarios y recepción/despacho</li>
              <li>Armado de pedidos, embalaje y paletizado</li>
              <li>Manejo de zorra hidráulica, autoelevador y puente grúa</li>
            </ul>
            <button
              type="button"
              class="btn-card select-service-btn"
              data-service="Operario de Depósito"
            >
              Cotizar este oficio
            </button>
          </article>
        </div>
      </div>
    </section>

    <!-- SECCIÓN CONSUMO DE API EXTERNA (Clima en Salta para planificar obra) -->
    <section id="clima-laboral" class="section section-alt">
      <div class="container">
        <header class="section-header">
          <h2>Planificación según Clima Actual (Salta)</h2>
          <p>Datos en vivo desde API meteorológica para organizar trabajos al aire libre o bajo techo.</p>
        </header>

        <!-- Contenedor que JavaScript rellena dinámicamente con fetch() -->
        <div id="weather-widget" class="weather-box" aria-live="polite">
          <p class="loading-text">Cargando condiciones climáticas de Salta...</p>
        </div>
      </div>
    </section>

    <!-- SECCIÓN COTIZADOR INTERACTIVO + ENVÍO A WHATSAPP -->
    <section id="cotizador" class="section">
      <div class="container cotizador-wrapper">
        <header class="section-header">
          <h2>Calculá un Estimado y Consultá</h2>
          <p>Completá los datos básicos para generar una estimación y enviarla directo por WhatsApp.</p>
        </header>

        <form id="quote-form" class="quote-form">
          <div class="form-group">
            <label for="client-name">Tu nombre o empresa</label>
            <input
              type="text"
              id="client-name"
              name="clientName"
              placeholder="Ej: Martín Pérez"
              required
            />
          </div>

          <div class="form-group">
            <label for="service-select">Oficio requerido</label>
            <select id="service-select" name="service" required>
              <option value="">-- Seleccioná un servicio --</option>
              <option value="Albañil">Albañil</option>
              <option value="Pintor de Obra">Pintor de Obra</option>
              <option value="Auxiliar Mecánico de Automotor">Auxiliar Mecánico de Automotor</option>
              <option value="Operario de Depósito">Operario de Depósito</option>
            </select>
          </div>

          <div class="form-group">
            <label for="work-units">Cantidad estimada (m², horas o jornadas)</label>
            <input
              type="number"
              id="work-units"
              name="units"
              min="1"
              max="500"
              value="1"
              required
            />
          </div>

          <div class="form-group">
            <label for="work-details">Breve descripción del trabajo</label>
            <textarea
              id="work-details"
              name="details"
              rows="3"
              placeholder="Ej: Pintura de living de 20m2 o servicio de cambio de aceite y filtros."
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-full">
            Calcular estimado y armar consulta
          </button>
        </form>

        <!-- Resultado dinámico inyectado por JavaScript -->
        <div id="quote-result" class="quote-result" hidden aria-live="polite"></div>
      </div>
    </section>
  </main>

  <!-- =====================================================================
       3. PIE DE PÁGINA / CONTACTO
       ===================================================================== -->
  <footer id="contacto" class="site-footer">
    <div class="container footer-grid">
      <div>
        <h3>Javier Quiroga</h3>
        <p>Servicios de Albañilería, Pintura de Obra, Auxiliar Mecánico y Operario de Depósito.</p>
      </div>

      <div>
        <h4>Zona y Horarios</h4>
        <p>Salta Capital y alrededores</p>
        <p>Lunes a Sábado: 08:00 a 18:00 hs</p>
      </div>

      <div>
        <h4>Contacto Directo</h4>
        <ul class="footer-links">
          <li>
            <!-- Reemplazá 5493885207054 por tu número real con código de área -->
            <a href="https://wa.me/5493885207054" target="_blank" rel="noopener noreferrer">
              WhatsApp Directo
            </a>
          </li>
          <li><a href="mailto:javierquiroga081187@gmail.com">contacto@ejemplo.com</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2026 Javier Quiroga — Proyecto Web publicado en GitHub Pages.</p>
    </div>
  </footer>

  <!-- Script principal al final del body para asegurar que el DOM ya esté cargado -->
  <script src="js/app.js"></script>
</body>
</html>

/* =========================================================================
   1. VARIABLES Y RESET BASE
   ========================================================================= */
:root {
  /* Paleta sobria orientada a obra, taller y logística */
  --color-primary: #0f2942;        /* Azul oscuro industrial */
  --color-primary-light: #1d446b;
  --color-accent: #f59e0b;         /* Ámbar / seguridad */
  --color-accent-hover: #d97706;

  --color-bg: #f8fafc;             /* Fondo general claro */
  --color-surface: #ffffff;        /* Tarjetas y formularios */
  --color-surface-alt: #eef2f6;    /* Secciones alternas */
  --color-text: #1e293b;           /* Texto principal */
  --color-text-muted: #475569;     /* Texto secundario */
  --color-border: #cbd5e1;

  --radius-sm: 6px;
  --radius-md: 12px;
  --shadow-sm: 0 2px 8px rgba(15, 41, 66, 0.06);
  --shadow-md: 0 8px 24px rgba(15, 41, 66, 0.1);
  --transition: 0.25s ease;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: "Inter", system-ui, -apple-system, sans-serif;
  background-color: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

/* Contenedor centrado con margen lateral seguro en móviles */
.container {
  width: 100%;
  max-width: 1140px;
  margin-inline: auto;
  padding-inline: 1.25rem;
}

/* =========================================================================
   2. ENCABEZADO Y NAVEGACIÓN (FLEXBOX)
   ========================================================================= */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-primary);
  color: #ffffff;
  box-shadow: var(--shadow-sm);
}

/* Flexbox para distribuir logo a la izquierda y navegación a la derecha */
.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 68px;
  gap: 1rem;
}

.logo {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-accent {
  background-color: var(--color-accent);
  color: var(--color-primary);
  padding: 0.15rem 0.45rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-list a {
  font-size: 0.95rem;
  font-weight: 500;
  color: #e2e8f0;
  transition: color var(--transition);
}

.nav-list a:hover {
  color: var(--color-accent);
}

.btn-nav {
  background-color: var(--color-accent);
  color: var(--color-primary) !important;
  font-weight: 700 !important;
  padding: 0.45rem 0.95rem;
  border-radius: var(--radius-sm);
  transition: background-color var(--transition);
}

.btn-nav:hover {
  background-color: var(--color-accent-hover);
}

/* Botón hamburguesa: oculto en escritorio, visible en móvil */
.menu-toggle {
  display: none;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  cursor: pointer;
}

/* =========================================================================
   3. HERO / PORTADA
   ========================================================================= */
.hero {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
  color: #ffffff;
  padding-block: 4.5rem;
}

.hero-content {
  max-width: 760px;
}

.hero-badge {
  display: inline-block;
  background-color: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(245, 158, 11, 0.45);
  color: #fcd34d;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

.hero h1 {
  font-size: clamp(1.9rem, 4vw, 3rem);
  line-height: 1.18;
  margin-bottom: 1rem;
}

.hero-description {
  font-size: 1.05rem;
  color: #e2e8f0;
  margin-bottom: 2rem;
  max-width: 62ch;
}

/* Flexbox para agrupar botones de acción */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

/* Botones reutilizables */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.75rem 1.35rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.95rem;
  border: none;
  cursor: pointer;
  transition: transform var(--transition), background-color var(--transition), opacity var(--transition);
}

.btn:active {
  transform: scale(0.98);
}

.btn-primary {
  background-color: var(--color-accent);
  color: var(--color-primary);
}

.btn-primary:hover {
  background-color: var(--color-accent-hover);
}

.btn-secondary {
  background-color: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.btn-full {
  width: 100%;
}

/* =========================================================================
   4. SECCIONES GENERALES Y FILTROS
   ========================================================================= */
.section {
  padding-block: 4rem;
}

.section-alt {
  background-color: var(--color-surface-alt);
}

.section-header {
  margin-bottom: 2rem;
}

.section-header h2 {
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  color: var(--color-primary);
  margin-bottom: 0.35rem;
}

.section-header p {
  color: var(--color-text-muted);
}

/* Barra de filtros con Flexbox */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2rem;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-text);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
}

.filter-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-btn.active {
  background-color: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
}

/* =========================================================================
   5. GRILLA DE LOS 4 OFICIOS (CSS GRID + FLEXBOX INTERNO EN TARJETAS)
   ========================================================================= */
.services-grid {
  display: grid;
  /* Se adapta automáticamente según el ancho disponible */
  grid-template-columns: repeat(auto-fit, minmax(255px, 1fr));
  gap: 1.5rem;
}

/* Tarjeta en columna con Flexbox para que todos los botones queden alineados abajo */
.service-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary-light);
}

/* Clase usada por JavaScript al filtrar */
.service-card.is-hidden {
  display: none;
}

.card-tag {
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background-color: #fef3c7;
  color: #92400e;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-sm);
  margin-bottom: 0.85rem;
}

.service-card h3 {
  font-size: 1.25rem;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.service-card > p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
  margin-bottom: 1rem;
}

.task-list {
  margin-bottom: 1.5rem;
}

.task-list li {
  position: relative;
  padding-left: 1.15rem;
  font-size: 0.9rem;
  color: var(--color-text);
  margin-bottom: 0.45rem;
}

.task-list li::before {
  content: "▸";
  position: absolute;
  left: 0;
  color: var(--color-accent-hover);
  font-weight: 700;
}

/* Empuja el botón al fondo de la tarjeta sin importar el largo del texto */
.btn-card {
  margin-top: auto;
  width: 100%;
  padding: 0.65rem 1rem;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--color-primary);
  background-color: transparent;
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all var(--transition);
}

.btn-card:hover {
  background-color: var(--color-primary);
  color: #ffffff;
}

/* =========================================================================
   6. WIDGET DE CLIMA (API) Y COTIZADOR
   ========================================================================= */
.weather-box {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 5px solid var(--color-primary);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.weather-stat {
  background-color: var(--color-bg);
  padding: 0.9rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid #e2e8f0;
}

.weather-stat span {
  display: block;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.weather-stat strong {
  font-size: 1.2rem;
  color: var(--color-primary);
}

.cotizador-wrapper {
  max-width: 720px;
}

.quote-form {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
}

.form-group {
  margin-bottom: 1.15rem;
}

.form-group label {
  display: block;
  font-weight: 600;
  font-size: 0.92rem;
  margin-bottom: 0.4rem;
  color: var(--color-primary);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--color-text);
  background-color: #ffffff;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary-light);
  box-shadow: 0 0 0 3px rgba(29, 68, 107, 0.15);
}

.quote-result {
  margin-top: 1.5rem;
  background-color: #ecfdf5;
  border: 1px solid #6ee7b7;
  color: #064e3b;
  padding: 1.35rem;
  border-radius: var(--radius-md);
}

.quote-result h3 {
  margin-bottom: 0.5rem;
  font-size: 1.15rem;
}

.quote-result p {
  margin-bottom: 0.9rem;
  font-size: 0.95rem;
}

/* =========================================================================
   7. PIE DE PÁGINA (CSS GRID)
   ========================================================================= */
.site-footer {
  background-color: var(--color-primary);
  color: #e2e8f0;
  padding-top: 3rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  padding-bottom: 2.5rem;
}

.site-footer h3,
.site-footer h4 {
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.site-footer p {
  font-size: 0.9rem;
  color: #cbd5e1;
  margin-bottom: 0.35rem;
}

.footer-links li {
  margin-bottom: 0.45rem;
}

.footer-links a {
  font-size: 0.9rem;
  color: var(--color-accent);
}

.footer-links a:hover {
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  text-align: center;
  padding: 1.15rem 1rem;
  font-size: 0.85rem;
  color: #94a3b8;
}

/* =========================================================================
   8. MEDIA QUERIES (RESPONSIVE MÓVIL Y TABLET)
   ========================================================================= */
@media (max-width: 768px) {
  .menu-toggle {
    display: inline-block;
  }

  .main-nav {
    display: none;
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    background-color: var(--color-primary);
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    padding: 1rem 1.25rem 1.5rem;
    box-shadow: var(--shadow-md);
  }

  /* Activada por JavaScript al tocar el botón menú */
  .main-nav.is-open {
    display: block;
  }

  .nav-list {
    flex-direction: column;
    align-items: stretch;
    gap: 0.85rem;
  }

  .nav-list a {
    display: block;
    padding-block: 0.35rem;
  }

  .btn-nav {
    text-align: center;
  }

  .hero {
    padding-block: 3.25rem;
  }
}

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
