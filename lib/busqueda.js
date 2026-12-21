// Búsqueda tolerante para el catálogo de Imprimete:
// - Ignora mayúsculas y acentos ("tóner" = "toner").
// - Permite escribir palabras en cualquier orden ("canon 057" encuentra
//   "TONER JDS CANON CRG 057H BK").
// - Tolera guiones o espacios faltantes ("crg057" encuentra "CRG 057H").
// - Al buscar, siempre muestra primero los productos con stock disponible
//   (o "A consultar" como COMBOS) ordenados por relevancia.

import { esAConsultar } from "./existencia.js";

export function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function compacto(texto) {
  return normalizarTexto(texto).replace(/\s+/g, "");
}

export function tieneStockParaBusqueda(p) {
  if (esAConsultar(p)) return true;
  return Number(p.existencia) > 0;
}

/**
 * Ordena una lista manteniendo SIEMPRE los productos en stock (o A consultar)
 * primero y los productos sin stock al final, aplicando el comparador dentro
 * de cada grupo.
 */
export function ordenarConStockPrimero(productos, comparador) {
  return [...productos].sort((a, b) => {
    const stockA = tieneStockParaBusqueda(a) ? 1 : 0;
    const stockB = tieneStockParaBusqueda(b) ? 1 : 0;
    if (stockB !== stockA) return stockB - stockA;
    return comparador ? comparador(a, b) : 0;
  });
}

/**
 * Calcula un puntaje de coincidencia (> 0 si coincide, 0 si no coincide).
 * Todos los tokens escritos deben aparecer en algún campo del producto
 * (ya sea por palabra o en versión compacta sin espacios/guiones).
 */
export function puntuarProducto(producto, consulta) {
  const consultaNorm = normalizarTexto(consulta);
  if (!consultaNorm) return 1;

  const tokens = consultaNorm.split(" ").filter(Boolean);
  if (tokens.length === 0) return 1;

  const codigoNorm = normalizarTexto(producto.codigo);
  const nombreNorm = normalizarTexto(producto.nombre);
  const marcaNorm = normalizarTexto(producto.marca);
  const modeloNorm = normalizarTexto(producto.modelo);
  const deptoNorm = normalizarTexto(producto.departamento);

  const textoCompleto = `${nombreNorm} ${codigoNorm} ${marcaNorm} ${modeloNorm} ${deptoNorm}`;
  const textoCompacto = compacto(textoCompleto);
  const consultaCompacta = compacto(consultaNorm);

  // Coincidencia directa por código exacto
  if (codigoNorm && codigoNorm === consultaNorm) return 100;

  // Cada token debe coincidir en el texto normalizado o en la versión compacta
  const todosCoinciden = tokens.every(
    (t) => textoCompleto.includes(t) || textoCompacto.includes(t)
  );
  if (!todosCoinciden && !textoCompacto.includes(consultaCompacta)) {
    return 0;
  }

  let puntaje = 10;
  if (codigoNorm.startsWith(consultaNorm)) puntaje += 40;
  if (nombreNorm.includes(consultaNorm)) puntaje += 30;
  if (textoCompacto.includes(consultaCompacta)) puntaje += 20;
  if (nombreNorm.startsWith(tokens[0])) puntaje += 15;
  if (marcaNorm.includes(tokens[0])) puntaje += 8;
  if (modeloNorm.includes(tokens[0])) puntaje += 8;

  return puntaje;
}

/**
 * Filtra y ordena una lista de productos según la consulta.
 * Cuando hay texto de búsqueda, prioriza siempre productos en stock primero
 * y luego por relevancia; los agotados aparecen al final.
 */
export function buscarProductos(productos, consulta) {
  const q = normalizarTexto(consulta);
  if (!q) return productos;

  return productos
    .map((p) => ({
      producto: p,
      puntaje: puntuarProducto(p, q),
      enStock: tieneStockParaBusqueda(p) ? 1 : 0,
    }))
    .filter((item) => item.puntaje > 0)
    .sort((a, b) => {
      if (b.enStock !== a.enStock) return b.enStock - a.enStock;
      if (b.puntaje !== a.puntaje) return b.puntaje - a.puntaje;
      return (a.producto.nombre || "").localeCompare(b.producto.nombre || "");
    })
    .map((item) => item.producto);
}
