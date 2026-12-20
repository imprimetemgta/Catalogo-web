// Configuración y cálculo referencial de Cashea para Imprimete C.A.
// Los porcentajes de inicial pueden variar según el nivel del usuario en la
// app de Cashea y promociones temporales (como días de 0% inicial).
// Si Cashea activa una promo de 0% inicial, basta con activar
// NEXT_PUBLIC_CASHEA_PROMO_CERO=true en Vercel (o cambiar activa: true aquí).

export const NIVELES_CASHEA = [
  { nivel: 1, inicialPct: 60, etiqueta: "Nivel 1" },
  { nivel: 2, inicialPct: 50, etiqueta: "Nivel 2" },
  { nivel: 3, inicialPct: 40, etiqueta: "Nivel 3" },
  { nivel: 4, inicialPct: 35, etiqueta: "Nivel 4" },
  { nivel: 5, inicialPct: 30, etiqueta: "Nivel 5" },
  { nivel: 6, inicialPct: 20, etiqueta: "Nivel 6" },
];

export const PROMO_CASHEA = {
  activa:
    String(process.env.NEXT_PUBLIC_CASHEA_PROMO_CERO || "").toLowerCase() ===
    "true",
  inicialPct: 0,
  cuotas: 3,
  etiqueta: "Promo 0% inicial",
};

export const NIVEL_CASHEA_DEFECTO = 1;
export const CUOTAS_CASHEA_DEFECTO = 3;
export const STORAGE_KEY_CASHEA = "imprimete_cashea_nivel";

export function obtenerNivelCashea(nivel) {
  const num = Number(nivel);
  return (
    NIVELES_CASHEA.find((n) => n.nivel === num) ||
    NIVELES_CASHEA[0]
  );
}

export function porcentajeInicialCashea(nivel, promoCero = PROMO_CASHEA.activa) {
  if (promoCero) return PROMO_CASHEA.inicialPct;
  return obtenerNivelCashea(nivel).inicialPct;
}

/**
 * Calcula inicial y cuotas sin interés con Cashea para un monto en USD.
 * Devuelve null si el precio no es válido o es <= 0.
 */
export function calcularCashea(
  precioUsd,
  nivel = NIVEL_CASHEA_DEFECTO,
  { promoCero = PROMO_CASHEA.activa, cuotas = CUOTAS_CASHEA_DEFECTO } = {}
) {
  const monto = Number(precioUsd);
  if (!Number.isFinite(monto) || monto <= 0) return null;

  const infoNivel = obtenerNivelCashea(nivel);
  const pct = promoCero ? PROMO_CASHEA.inicialPct : infoNivel.inicialPct;
  const inicialUsd = round2((monto * pct) / 100);
  const saldoUsd = round2(Math.max(0, monto - inicialUsd));
  const numCuotas = Math.max(1, Number(cuotas) || CUOTAS_CASHEA_DEFECTO);
  const cuotaUsd = round2(saldoUsd / numCuotas);

  return {
    nivel: infoNivel.nivel,
    etiquetaNivel: infoNivel.etiqueta,
    porcentajeInicial: pct,
    inicialUsd,
    saldoUsd,
    cuotas: numCuotas,
    cuotaUsd,
    esPromoCero: Boolean(promoCero),
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
