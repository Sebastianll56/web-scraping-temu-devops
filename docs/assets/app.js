
"use strict";

/*
 * Aplicación web académica para analizar datos observados
 * del portátil SUXI 2026.
 *
 * Los cuatro primeros campos proceden de la extracción
 * sobre un archivo HTML local de demostración.
 *
 * Las especificaciones adicionales fueron transcritas
 * de la captura de la publicación.
 *
 * No se realizan solicitudes automáticas a Temu.
 */

// ================================================
// 1. DATOS DEL PRODUCTO
// ================================================

const productData = {
  producto: "Portátil SUXI 2026 de 15,6 pulgadas",
  plataforma: "Temu",
  precio_cop: 900646,
  calificacion: 5.0,
  cantidad_resenas: 5,
  ventas_visibles: 35,

  especificaciones: {
    procesador: "Intel 6500Y",
    memoria_ram: "16 GB DDR4",
    almacenamiento: "128 GB SSD",
    pantalla: "15,6 pulgadas HD IPS"
  },

  procedencia: {
    campos_procesados_localmente: [
      "titulo",
      "precio",
      "calificacion",
      "cantidad_resenas"
    ],
    metodo: "BeautifulSoup sobre archivo HTML local de demostración",
    datos_complementarios:
      "Transcripción de la captura de la publicación aportada para la actividad",
    extraccion_en_vivo: false
  },

  url_referencia:
    "https://www.temu.com/co/suxi-2026--portatil--de--de-15-6-pulgadas-16gb-ddr4-128-256-512gb-ssd-procesador--de--rendimiento-pantalla-hd-gran-capacidad-de-bateria-camara-hd-ideal-para--de--entretenimiento-estudio-y-videoconferencias-g-607516930985007.html"
};


// ================================================
// 2. FORMATO DE VALORES MONETARIOS
// ================================================

function formatCOP(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);
}


// ================================================
// 3. LÓGICA DEL EVALUADOR DE PRESUPUESTO
// ================================================

/*
 * Función independiente de la interfaz gráfica.
 * Permite realizar pruebas automatizadas con Node.js.
 */

function calculateBudget(budgetValue, price = productData.precio_cop) {

  const budget = Number(budgetValue);

  // Validar que el presupuesto sea numérico y positivo.
  if (!Number.isFinite(budget) || budget <= 0) {
    return {
      valid: false,
      withinBudget: false,
      budget: null,
      price,
      difference: null,
      additionalRequired: null
    };
  }

  // Calcular la diferencia entre presupuesto y precio.
  const difference = budget - price;

  return {
    valid: true,
    withinBudget: difference >= 0,
    budget,
    price,
    difference,
    additionalRequired: difference < 0
      ? Math.abs(difference)
      : 0
  };
}


// ================================================
// 4. EVALUACIÓN VISUAL DEL PRESUPUESTO
// ================================================

function evaluateBudget(event) {
  event.preventDefault();

  const input = document.getElementById("budget-input");
  const result = document.getElementById("budget-result");

  const evaluation = calculateBudget(input.value);

  result.className = "result-box";

  // Mostrar mensaje cuando el presupuesto no es válido.
  if (!evaluation.valid) {
    result.classList.add("warning");

    result.innerHTML = `
      <span class="result-icon" aria-hidden="true">!</span>
      <p>
        Ingresa un presupuesto mayor que cero
        para realizar la comparación.
      </p>
    `;

    input.focus();
    return;
  }

  // Caso 1: el presupuesto alcanza para comprar el producto.
  if (evaluation.withinBudget) {
    result.classList.add("success");

    result.innerHTML = `
      <span class="result-icon" aria-hidden="true">✓</span>
      <p>
        <strong>
          El precio observado está dentro del presupuesto.
        </strong>
        <br>
        Presupuesto: ${formatCOP(evaluation.budget)}.
        Diferencia disponible:
        ${formatCOP(evaluation.difference)}.
      </p>
    `;

  } else {

    // Caso 2: el presupuesto no alcanza.
    result.classList.add("warning");

    result.innerHTML = `
      <span class="result-icon" aria-hidden="true">!</span>
      <p>
        <strong>
          El precio observado supera el presupuesto.
        </strong>
        <br>
        Presupuesto: ${formatCOP(evaluation.budget)}.
        Valor adicional requerido:
        ${formatCOP(evaluation.additionalRequired)}.
      </p>
    `;
  }
}


// ================================================
// 5. DESCARGA DE INFORMACIÓN JSON
// ================================================

function downloadProductData() {

  const payload = {
    ...productData,
    nota:
      "Datos de referencia académica. El precio y los indicadores pueden cambiar. No corresponde a una extracción en vivo."
  };

  const blob = new Blob(
    [JSON.stringify(payload, null, 2)],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "analisis_portatil_suxi_2026.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}


// ================================================
// 6. INICIALIZACIÓN DE LA APLICACIÓN
// ================================================

function initializeApp() {

  const budgetForm = document.getElementById("budget-form");
  const downloadButton = document.getElementById("download-json");
  const productLink = document.getElementById("product-link");

  if (!budgetForm || !downloadButton || !productLink) {
    console.error("No se encontraron todos los elementos de la aplicación.");
    return;
  }

  budgetForm.addEventListener("submit", evaluateBudget);

  downloadButton.addEventListener(
    "click",
    downloadProductData
  );

  productLink.href = productData.url_referencia;

  const ratingBar = document.getElementById("rating-bar");

  if (ratingBar) {
    ratingBar.style.width =
      `${Math.min(100, Math.max(0, productData.calificacion / 5 * 100))}%`;
  }
}


// ================================================
// 7. COMPATIBILIDAD CON NODE.JS
// ================================================

// Exportar las funciones para ejecutar pruebas automatizadas.
if (typeof module !== "undefined" && module.exports) {

  module.exports = {
    productData,
    formatCOP,
    calculateBudget
  };
}

// Inicializar únicamente cuando el código se ejecuta
// dentro del navegador.
if (typeof document !== "undefined") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeApp
  );
}
