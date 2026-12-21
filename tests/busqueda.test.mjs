import test from "node:test";
import assert from "node:assert/strict";
import {
  buscarProductos,
  ordenarConStockPrimero,
  puntuarProducto,
} from "../lib/busqueda.js";

const MUESTRA = [
  {
    codigo: "01002",
    nombre: "TONER JDS CANON CRG 057H BK",
    marca: "JD SOLUTIONS",
    modelo: "REND:10000.PAG.",
    departamento: "TONER JD SOLUTIONS",
    existencia: 0,
  },
  {
    codigo: "01009",
    nombre: "TONER JDS CANON CRG 057 BK",
    marca: "JD SOLUTIONS",
    modelo: "CRG-057",
    departamento: "TONER JD SOLUTIONS",
    existencia: 4,
  },
  {
    codigo: "15020",
    nombre: "TINTA EPSON T664120 NEGRO",
    marca: "EPSON",
    modelo: "L3110",
    departamento: "TINTAS",
    existencia: 12,
  },
];

test("encuentra productos con palabras en distinto orden, sin tildes o sin espacios", () => {
  assert.ok(puntuarProducto(MUESTRA[0], "tóner canon 057h") > 0);
  assert.ok(puntuarProducto(MUESTRA[0], "crg057") > 0);
  assert.ok(puntuarProducto(MUESTRA[2], "epson 664") > 0);
  assert.ok(puntuarProducto(MUESTRA[2], "l3110 tinta") > 0);
});

test("al buscar devuelve primero los productos en stock y al final los agotados", () => {
  const res = buscarProductos(MUESTRA, "canon 057");
  assert.equal(res.length, 2);
  assert.equal(res[0].codigo, "01009"); // existencia 4 primero
  assert.equal(res[1].codigo, "01002"); // existencia 0 después
});

test("ordenarConStockPrimero mantiene los agotados al final incluso ordenando por precio", () => {
  const conPrecios = [
    { codigo: "A", precio: 5, existencia: 0 },
    { codigo: "B", precio: 30, existencia: 3 },
    { codigo: "C", precio: 10, existencia: 2 },
    { codigo: "D", precio: 1, existencia: 0 },
  ];
  const res = ordenarConStockPrimero(conPrecios, (a, b) => a.precio - b.precio);
  assert.deepEqual(
    res.map((p) => p.codigo),
    ["C", "B", "D", "A"]
  );
});
