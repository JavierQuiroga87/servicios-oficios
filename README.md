# servicios-oficios
Cotizacion de Oficios para Trabajos Particulares o para empresas


1. Presentación y objetivo
"El proyecto es una página web estática pensada para ofrecer y cotizar servicios de oficio de forma directa: Albañil, Pintor de Obra, Auxiliar Mecánico de Automotor y Operario de Depósito. La idea es resolver una necesidad real: que un cliente pueda ver qué hago, filtrar según lo que necesita, revisar si el clima acompaña y armar una consulta rápida por WhatsApp."

2. Estructura y HTML semántico
"El proyecto está organizado en carpetas separadas: index.html, css/styles.css y js/app.js. En el HTML usé etiquetas semánticas como (header, nav, main, section, article para cada oficio y footer), además de atributos data-* en las tarjetas y botones para conectar la estructura con JavaScript de forma limpia."

3. Diseño responsivo con Flexbox y CSS Grid
"En styles.css definí variables en :root para mantener una paleta coherente. Usé Flexbox para la barra de navegación, los botones de filtro y para alinear los botones al pie de cada tarjeta (margin-top: auto). Para la grilla de los cuatro oficios usé CSS Grid con repeat(auto-fit, minmax(255px, 1fr)), que adapta la cantidad de columnas según el ancho de pantalla junto con media queries para el menú móvil."

4. Interactividad, DOM y consumo de API en JavaScript
"En app.js dividí el código en funciones por responsabilidad: manejo del menú móvil, filtrado de tarjetas por categoría, consumo de la API pública de Open-Meteo con fetch, async/await y try/catch para mostrar el clima actual de Salta y sugerir si conviene trabajar al aire libre o bajo techo, y un cotizador que calcula un rango estimativo y arma un enlace de WhatsApp con encodeURIComponent."

5. Despliegue en GitHub Pages
"Finalmente subí la carpeta del proyecto a un repositorio público en GitHub y activé GitHub Pages desde la rama main en la raíz (/ (root)), dejando el sitio publicado y accesible desde cualquier navegador o celular."
