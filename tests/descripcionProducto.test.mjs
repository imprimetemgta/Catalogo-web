import test from "node:test";
import assert from "node:assert/strict";
import {
  generarDescripcionLocal,
  parsearDescripcionCache,
  serializarDescripcionCache,
} from "../lib/descripcionProducto.js";

test("generarDescripcionLocal detecta tóner, color y datos reales sin inventar", () => {
  const res = generarDescripcionLocal({
    codigo: "01002",
    nombre: "TONER JDS CANON CRG 057H BK",
    marca: "JD SOLUTIONS",
    modelo: "REND:10000.PAG.",
    departamento: "TONER JD SOLUTIONS",
  });

  assert.equal(res.origen, "automatica");
  assert.match(res.resumen, /cartucho de tóner/i);
  assert.match(res.resumen, /JD SOLUTIONS/);
  assert.ok(res.destacados.some((d) => d.includes("Negro (BK)")));
  assert.ok(res.destacados.some((d) => d.includes("JD SOLUTIONS")));
});

test("serializarDescripcionCache y parsearDescripcionCache conservan los datos", () => {
  const raw = serializarDescripcionCache({
    resumen: "Tinta original de alto rendimiento.",
    destacados: ["Color negro", "Uso en oficina"],
  });
  const parsed = parsearDescripcionCache(raw);
  assert.equal(parsed.origen, "cache");
  assert.equal(parsed.resumen, "Tinta original de alto rendimiento.");
  assert.deepEqual(parsed.destacados, ["Color negro", "Uso en oficina"]);
});

test("parsearDescripcionCache soporta texto plano heredado", () => {
  const parsed = parsearDescripcionCache("Descripción guardada manualmente.");
  assert.equal(parsed.resumen, "Descripción guardada manualmente.");
  assert.deepEqual(parsed.destacados, []);
});
