"use client";

import { calcularCashea } from "@/lib/cashea";

/**
 * Franja amarilla (#FFE600, color Cashea) que muestra directamente la inicial
 * estimada sin repetir texto innecesario.
 */
export default function BloqueCashea({
  precio,
  nivelCashea,
  onClick,
}) {
  const cashea = calcularCashea(precio, nivelCashea, { promoCero: false });
  if (!cashea) return null;

  const Wrapper = onClick ? "button" : "div";
  const extraProps = onClick ? { type: "button", onClick } : {};

  return (
    <Wrapper
      {...extraProps}
      title={`Cashea Nivel ${cashea.nivel} (${cashea.porcentajeInicial}%): inicial $${cashea.inicialUsd.toFixed(2)} + ${cashea.cuotas} cuotas de $${cashea.cuotaUsd.toFixed(2)}`}
      className="mt-2 flex w-full items-center justify-between gap-1.5 rounded-xl bg-[#FFE600] px-2.5 py-1 text-left text-[#14161f] transition hover:brightness-95 sm:py-1.5"
    >
      <span className="text-[11px] font-extrabold tracking-tight text-[#14161f] sm:text-xs">
        Inicial
      </span>
      <span className="tabular font-mono text-[11px] font-extrabold text-[#14161f] sm:text-xs">
        ${cashea.inicialUsd.toFixed(2)}
      </span>
    </Wrapper>
  );
}
