"use client";

import { useEffect, useRef, useState } from "react";
import { X, Check } from "lucide-react";
import IconoWhatsApp from "./IconoWhatsApp";
import IconoCashea from "./IconoCashea";
import { NIVELES_CASHEA, obtenerNivelCashea } from "@/lib/cashea";
import { urlWhatsApp } from "@/lib/tienda";

/**
 * Botones flotantes en la esquina inferior derecha:
 * - Arriba: selector rápido de nivel Cashea ("¿Qué nivel de Cashea eres?")
 * - Abajo: botón directo de WhatsApp con el logo oficial
 */
export default function BotonWhatsAppFlotante({
  nivelCashea,
  setNivelCashea,
}) {
  const [abierto, setAbierto] = useState(false);
  const contRef = useRef(null);
  const infoNivel = obtenerNivelCashea(nivelCashea);

  useEffect(() => {
    if (!abierto) return;
    const alClickFuera = (e) => {
      if (contRef.current && !contRef.current.contains(e.target)) {
        setAbierto(false);
      }
    };
    const alEscape = (e) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("mousedown", alClickFuera);
    document.addEventListener("keydown", alEscape);
    return () => {
      document.removeEventListener("mousedown", alClickFuera);
      document.removeEventListener("keydown", alEscape);
    };
  }, [abierto]);

  const href = urlWhatsApp(
    "¡Hola! Estoy viendo la tienda web de Imprimete y necesito asesoría."
  );

  return (
    <div
      ref={contRef}
      className="fixed bottom-4 right-3.5 z-40 flex flex-col items-end gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3.5"
    >
      {/* Popover flotante: ¿Qué nivel de Cashea eres? */}
      {abierto && (
        <div
          role="dialog"
          aria-label="Seleccionar nivel de Cashea"
          className="animate-fade-slide-up w-72 overflow-hidden rounded-2xl border border-[#e6cf00] bg-white shadow-2xl dark:border-[#FFE600]/40 dark:bg-[#111827]"
        >
          <div className="flex items-center justify-between bg-[#FFE600] px-4 py-2.5 text-[#14161f]">
            <div className="flex items-center gap-2">
              <IconoCashea className="text-[14px]" />
              <span className="text-xs font-bold">¿Qué nivel eres?</span>
            </div>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar selector de Cashea"
              className="rounded-full p-0.5 text-[#14161f]/75 transition hover:bg-black/10 hover:text-[#14161f]"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-3.5">
            <p className="text-xs leading-relaxed text-ink-muted dark:text-slate-300">
              Elige tu nivel de Cashea para ajustar las iniciales en todos los
              productos:
            </p>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              {NIVELES_CASHEA.map((item) => {
                const activo = nivelCashea === item.nivel;
                return (
                  <button
                    key={item.nivel}
                    type="button"
                    onClick={() => {
                      setNivelCashea(item.nivel);
                      setAbierto(false);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      activo
                        ? "border-[#e6cf00] bg-[#FFE600] text-[#14161f] shadow-sm"
                        : "border-slate-200 bg-slate-50 text-ink hover:border-[#FFE600] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-[#FFE600]"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      {activo && <Check size={12} />}
                      {item.etiqueta}
                    </span>
                    <span className="tabular font-mono text-[11px]">
                      {item.inicialPct}%
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-[10px] text-ink-faint dark:text-slate-400">
              Cálculo referencial en 3 cuotas sin interés cada 14 días.
            </p>
          </div>
        </div>
      )}

      {/* Botón flotante de Inicial / Nivel Cashea (arriba de WhatsApp) */}
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-label={`Cambiar nivel de Cashea, actual ${infoNivel.etiqueta}`}
        className="flex items-center gap-1.5 rounded-full border border-[#e6cf00] bg-[#FFE600] px-3 py-2 text-[#14161f] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:brightness-95 hover:shadow-xl focus-visible:outline-brand-navy sm:gap-2 sm:px-4 sm:py-2.5"
      >
        <span className="text-xs font-extrabold tracking-tight text-[#14161f]">
          Inicial
        </span>
        <span className="tabular rounded-full bg-[#14161f]/10 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-[#14161f] sm:px-2 sm:text-[11px]">
          Nv.{infoNivel.nivel}
          <span className="hidden sm:inline"> · {infoNivel.inicialPct}%</span>
        </span>
      </button>

      {/* Botón flotante de WhatsApp */}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chatear por WhatsApp con Imprimete"
        className="flex items-center gap-2.5 rounded-full bg-[#25D366] p-3 text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-xl focus-visible:outline-brand-cyan sm:px-5 sm:py-3.5"
      >
        <IconoWhatsApp size={22} className="shrink-0 sm:h-6 sm:w-6" />
        <span className="hidden text-sm font-bold tracking-tight sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
