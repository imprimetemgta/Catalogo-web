import test from "node:test";
import assert from "node:assert/strict";
import {
  calcularCashea,
  obtenerNivelCashea,
  porcentajeInicialCashea,
} from "../lib/cashea.js";

test("obtenerNivelCashea devuelve nivel 1 por defecto si es inválido", () => {
  assert.equal(obtenerNivelCashea(99).nivel, 1);
  assert.equal(obtenerNivelCashea(6).inicialPct, 20);
});

test("calcularCashea calcula inicial y 3 cuotas para nivel 1 (60%) y nivel 6 (20%)", () => {
  const nv1 = calcularCashea(100, 1, { promoCero: false });
  assert.equal(nv1.porcentajeInicial, 60);
  assert.equal(nv1.inicialUsd, 60);
  assert.equal(nv1.saldoUsd, 40);
  assert.equal(nv1.cuotas, 3);
  assert.equal(nv1.cuotaUsd, 13.33);

  const nv6 = calcularCashea(100, 6, { promoCero: false });
  assert.equal(nv6.porcentajeInicial, 20);
  assert.equal(nv6.inicialUsd, 20);
  assert.equal(nv6.saldoUsd, 80);
  assert.equal(nv6.cuotaUsd, 26.67);
});

test("calcularCashea soporta promo de 0% inicial", () => {
  const promo = calcularCashea(90, 2, { promoCero: true });
  assert.equal(promo.esPromoCero, true);
  assert.equal(promo.porcentajeInicial, 0);
  assert.equal(promo.inicialUsd, 0);
  assert.equal(promo.cuotaUsd, 30);
  assert.equal(porcentajeInicialCashea(1, true), 0);
});

test("calcularCashea devuelve null para precios inválidos o cero", () => {
  assert.equal(calcularCashea(0, 1), null);
  assert.equal(calcularCashea(-10, 1), null);
  assert.equal(calcularCashea("abc", 1), null);
});
