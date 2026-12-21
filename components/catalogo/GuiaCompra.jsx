"use client";

import { useState } from "react";
import {
  Printer,
  Droplets,
  Package,
  Wrench,
  Layers,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Check,
} from "lucide-react";
import { SpotlightCard } from "./MagicUI";
import IconoCashea from "./IconoCashea";
import { NIVELES_CASHEA, obtenerNivelCashea } from "@/lib/cashea";

const NECESIDADES = [
  {
    id: "toner",
    titulo: "Tóner láser",
    subtitulo: "Cartuchos y recargas",
    icono: Printer,
    acento:
      "border-brand-navy/20 hover:border-brand-navy bg-brand-navy/[0.03] dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-cyan",
    iconoColor: "bg-brand-navy text-white",
    spotlight: "rgba(33, 59, 134, 0.16)",
    termino: "toner",
  },
  {
    id: "tinta",
    titulo: "Tintas",
    subtitulo: "Botellas, kits y recarga",
    icono: Droplets,
    acento:
      "border-brand-cyan/30 hover:border-brand-cyan bg-brand-cyan/[0.04] dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-cyan",
    iconoColor: "bg-brand-cyan text-white",
    spotlight: "rgba(29, 154, 214, 0.18)",
    termino: "tinta",
  },
  {
    id: "combos",
    titulo: "Combos y ofertas",
    subtitulo: "Paquetes especiales",
    icono: Package,
    acento:
      "border-brand-magenta/25 hover:border-brand-magenta bg-brand-magenta/[0.04] dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-magenta",
    iconoColor: "bg-brand-magenta text-white",
    spotlight: "rgba(226, 5, 125, 0.16)",
    departamento: "COMBOS",
  },
  {
    id: "repuestos",
    titulo: "Repuestos",
    subtitulo: "Partes y mantenimiento",
    icono: Wrench,
    acento:
      "border-brand-amber/30 hover:border-brand-amber bg-brand-yellow/10 dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-yellow",
    iconoColor: "bg-brand-amber text-white",
    spotlight: "rgba(243, 232, 35, 0.16)",
    departamento: "REPUESTOS IMPRESORAS",
  },
  {
    id: "nuevos",
    titulo: "Recién llegados",
    subtitulo: "Lo más nuevo en tienda",
    icono: Sparkles,
    acento:
      "border-brand-magenta/25 hover:border-brand-magenta bg-brand-magenta/[0.04] dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-magenta",
    iconoColor: "bg-brand-magentaDeep text-white",
    spotlight: "rgba(226, 5, 125, 0.16)",
    soloNuevos: true,
  },
  {
    id: "todo",
    titulo: "Ver todo",
    subtitulo: "Explorar el catálogo",
    icono: Layers,
    acento:
      "border-slate-200 hover:border-brand-navy bg-white dark:border-slate-700/90 dark:bg-slate-900/70 dark:hover:border-brand-cyan",
    iconoColor: "bg-ink text-white dark:bg-slate-700",
    spotlight: "rgba(29, 154, 214, 0.14)",
    todos: true,
  },
];

export default function GuiaCompra({
  nivelCashea,
  setNivelCashea,
  onAplicarGuia,
  guiaActiva,
  onLimpiarGuia,
}) {
  const [paso, setPaso] = useState(1); // 1: Qué necesitas | 2: Nivel Cashea
  const [necesidadElegida, setNecesidadElegida] = useState(null);

  const infoNivel = obtenerNivelCashea(nivelCashea);

  const elegirNecesidad = (item) => {
    setNecesidadElegida(item);
    setPaso(2);
  };

  const finalizarConNivel = (nivel) => {
    if (nivel) setNivelCashea(nivel);
    onAplicarGuia({
      necesidad: necesidadElegida,
      nivel: nivel || nivelCashea,
    });
  };

  if (guiaActiva) {
    return (
      <section className="mx-auto max-w-7xl px-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-navy/15 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-navy text-white dark:bg-brand-cyan dark:text-ink">
              <Check size={15} />
            </span>
            <span className="font-semibold text-ink dark:text-slate-100">
              Tu guía activa:{" "}
              <span className="text-brand-navy dark:text-brand-cyan">
                {guiaActiva.necesidad?.titulo || "Todo el catálogo"}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE600] px-2.5 py-0.5 text-xs font-extrabold text-[#14161f]">
              <IconoCashea />
              <span>
                {infoNivel.etiqueta} ({infoNivel.inicialPct}%)
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setPaso(1);
              setNecesidadElegida(null);
              onLimpiarGuia();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-ink-muted transition hover:border-brand-navy/40 hover:text-brand-navy dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
          >
            <RotateCcw size={13} />
            Cambiar preferencias
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Guía rápida de compra"
      className="mx-auto max-w-7xl px-4 pt-5"
    >
      <div className="relative overflow-hidden rounded-3xl border border-brand-navy/15 bg-white shadow-sm dark:border-slate-800 dark:bg-[#111827]">
        {/* Franja CMYK firma de Imprimete */}
        <div className="grid h-1.5 w-full grid-cols-4">
          <div className="bg-brand-navy" />
          <div className="bg-brand-cyan" />
          <div className="bg-brand-magenta" />
          <div className="bg-brand-yellow" />
        </div>

        <div className="p-3.5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-brand-navy px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-brand-cyan dark:text-ink">
                  Paso {paso}/2
                </span>
                <span className="text-[11px] font-semibold text-brand-magentaDeep dark:text-pink-400 sm:text-xs">
                  Guía rápida
                </span>
              </div>
              <h2 className="mt-1 text-base font-extrabold text-ink dark:text-white sm:mt-1.5 sm:text-xl">
                {paso === 1
                  ? "¿Qué necesitas hoy?"
                  : "¿En qué nivel de Cashea estás?"}
              </h2>
            </div>

            {paso === 2 && (
              <button
                type="button"
                onClick={() => setPaso(1)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:underline dark:text-brand-cyan"
              >
                <RotateCcw size={13} />
                Cambiar selección ({necesidadElegida?.titulo})
              </button>
            )}
          </div>

          {/* PASO 1: ¿Qué necesitas hoy? — compacto en móvil */}
          {paso === 1 && (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-6">
              {NECESIDADES.map((item) => {
                const Icono = item.icono;
                return (
                  <SpotlightCard
                    key={item.id}
                    as="button"
                    type="button"
                    onClick={() => elegirNecesidad(item)}
                    spotlightColor={item.spotlight}
                    className={`group rounded-xl border p-2.5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:rounded-2xl sm:p-3.5 ${item.acento}`}
                  >
                    <div className="flex items-center gap-2.5 sm:flex-col sm:items-start sm:gap-0">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm sm:h-9 sm:w-9 sm:rounded-xl ${item.iconoColor}`}
                      >
                        <Icono size={16} />
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-xs font-bold text-ink dark:text-slate-100 sm:mt-2.5 sm:text-sm">
                          {item.titulo}
                        </span>
                        <span className="mt-0.5 hidden text-[11px] leading-snug text-ink-muted dark:text-slate-400 sm:block">
                          {item.subtitulo}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          )}

          {/* PASO 2: Nivel de Cashea (Niveles 1 al 6) */}
          {paso === 2 && (
            <div className="mt-3 sm:mt-4">
              <p className="text-xs text-ink-muted dark:text-slate-400">
                Elige tu nivel para ver tu{" "}
                <strong className="text-ink dark:text-white">inicial</strong> y{" "}
                <strong className="text-ink dark:text-white">3 cuotas</strong>{" "}
                en cada producto.
              </p>

              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:mt-3 sm:gap-2.5 lg:grid-cols-6">
                {NIVELES_CASHEA.map((item) => {
                  const esActual = nivelCashea === item.nivel;
                  return (
                    <SpotlightCard
                      key={item.nivel}
                      as="button"
                      type="button"
                      onClick={() => finalizarConNivel(item.nivel)}
                      spotlightColor="rgba(243, 232, 35, 0.2)"
                      className={`rounded-xl border p-2.5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:rounded-2xl sm:p-3.5 ${
                        esActual
                          ? "border-[#e6cf00] bg-[#FFE600] text-[#14161f] shadow-sm"
                          : "border-slate-200 bg-slate-50/80 text-ink hover:border-[#FFE600] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-[#FFE600]"
                      }`}
                    >
                      <div className="flex flex-col justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wide sm:text-[11px] ${
                            esActual
                              ? "text-[#14161f]"
                              : "text-ink-muted dark:text-slate-400"
                          }`}
                        >
                          {item.etiqueta}
                        </span>
                        <span className="tabular mt-0.5 font-mono text-lg font-extrabold sm:mt-1 sm:text-2xl">
                          {item.inicialPct}%
                        </span>
                        <span
                          className={`text-[10px] ${
                            esActual
                              ? "text-[#14161f]/80"
                              : "text-ink-faint dark:text-slate-400"
                          }`}
                        >
                          inicial
                        </span>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] text-ink-faint dark:text-slate-400">
                  Los porcentajes son referenciales según tu cuenta vigente en
                  la app Cashea.
                </p>
                <button
                  type="button"
                  onClick={() => finalizarConNivel(nivelCashea)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-magenta"
                >
                  Continuar con {infoNivel.etiqueta}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
