
"use strict";

/*
 * Pruebas automatizadas de la aplicación web.
 * Se utiliza el módulo integrado node:test.
 */

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  productData,
  formatCOP,
  calculateBudget
} = require("../docs/assets/app.js");


// ================================================
// PRUEBA 1: DATOS DEL PRODUCTO
// ================================================

test("Debe cargar correctamente el precio del producto", () => {

  assert.equal(productData.precio_cop, 900646);

});


// ================================================
// PRUEBA 2: PRESUPUESTO INFERIOR AL PRECIO
// ================================================

test("Debe identificar cuando el presupuesto es insuficiente", () => {

  const result = calculateBudget(800000);

  assert.equal(result.valid, true);
  assert.equal(result.withinBudget, false);
  assert.equal(result.additionalRequired, 100646);

});


// ================================================
// PRUEBA 3: PRESUPUESTO SUPERIOR AL PRECIO
// ================================================

test("Debe identificar cuando el presupuesto es suficiente", () => {

  const result = calculateBudget(1000000);

  assert.equal(result.valid, true);
  assert.equal(result.withinBudget, true);
  assert.equal(result.difference, 99354);

});


// ================================================
// PRUEBA 4: PRESUPUESTO EXACTO
// ================================================

test("Debe aceptar un presupuesto igual al precio", () => {

  const result = calculateBudget(900646);

  assert.equal(result.valid, true);
  assert.equal(result.withinBudget, true);
  assert.equal(result.difference, 0);

});


// ================================================
// PRUEBA 5: PRESUPUESTO VACÍO
// ================================================

test("Debe rechazar un presupuesto vacío", () => {

  const result = calculateBudget("");

  assert.equal(result.valid, false);

});


// ================================================
// PRUEBA 6: PRESUPUESTO IGUAL A CERO
// ================================================

test("Debe rechazar un presupuesto igual a cero", () => {

  const result = calculateBudget(0);

  assert.equal(result.valid, false);

});


// ================================================
// PRUEBA 7: PRESUPUESTO NEGATIVO
// ================================================

test("Debe rechazar un presupuesto negativo", () => {

  const result = calculateBudget(-500000);

  assert.equal(result.valid, false);

});


// ================================================
// PRUEBA 8: VALOR NO NUMÉRICO
// ================================================

test("Debe rechazar valores que no sean numéricos", () => {

  const result = calculateBudget("texto");

  assert.equal(result.valid, false);

});


// ================================================
// PRUEBA 9: FORMATO MONETARIO
// ================================================

test("Debe formatear correctamente los valores monetarios", () => {

  const result = formatCOP(900646);

  assert.match(result, /900\.646/);

});
