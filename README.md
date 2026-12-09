# servicios-oficios
Cotizacion de Oficios para Trabajos Particulares o para empresas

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
