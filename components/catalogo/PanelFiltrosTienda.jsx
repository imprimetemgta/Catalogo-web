"use client";

import { useState } from "react";
import {
  ChevronDown,
  Search,
  Check,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

/**
 * Panel lateral de filtros rediseñado:
 * - Interruptores tipo switch para filtros rápidos
 * - Secciones plegables con buscador interno para Departamento y Marca
 * - Conteo real de productos por cada opción
 * - Soporte completo para tema claro y oscuro
 */
export default function PanelFiltrosTienda({
  departamentos,
  conteoDepartamentos = {},
  departamento,
  setDepartamento,
  marcas,
  conteoMarcas = {},
  marca,
  setMarca,
  masNuevos,
  setMasNuevos,
  soloDisponibles,
  setSoloDisponibles,
  sinImagen,
  setSinImagen,
  filtrosActivos,
  limpiarFiltros,
}) {
  return (
    <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/90">
      {/* Cabecera */}
      <div className="flex items-center justify-between pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-navy/10 text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
            <SlidersHorizontal size={14} />
          </span>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink dark:text-white">
              Filtros
            </h2>
            {filtrosActivos > 0 && (
              <p className="text-[10px] font-semibold text-brand-magentaDeep dark:text-pink-400">
                {filtrosActivos}{" "}
                {filtrosActivos === 1 ? "activo" : "activos"}
              </p>
            )}
          </div>
        </div>

        {filtrosActivos > 0 && (
          <button
            type="button"
            onClick={limpiarFiltros}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-brand-magentaDeep transition hover:bg-brand-magenta/10 dark:text-pink-400"
          >
            <RotateCcw size={11} />
            Limpiar
          </button>
        )}
      </div>

      {/* Filtros rápidos con switches */}
      <div className="space-y-2.5 py-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-faint dark:text-slate-400">
          Opciones rápidas
        </p>
        <SwitchFila
          etiqueta="Más nuevos primero"
          activo={masNuevos}
          onCambiar={setMasNuevos}
        />
        <SwitchFila
          etiqueta="Solo disponibles"
          activo={soloDisponibles}
          onCambiar={setSoloDisponibles}
        />
        <SwitchFila
          etiqueta="Sin imagen"
          activo={sinImagen}
          onCambiar={setSinImagen}
        />
      </div>

      {/* Departamento */}
      <SeccionLista
        titulo="Departamento"
        etiquetaTodos="Todos los departamentos"
        opciones={departamentos}
        conteos={conteoDepartamentos}
        valorTodos="Todos"
        valor={departamento}
        onCambiar={setDepartamento}
        abiertaPorDefecto
      />

      {/* Marca */}
      <SeccionLista
        titulo="Marca"
        etiquetaTodos="Todas las marcas"
        opciones={marcas}
        conteos={conteoMarcas}
        valorTodos="Todas"
        valor={marca}
        onCambiar={setMarca}
        abiertaPorDefecto={false}
      />
    </div>
  );
}

function SwitchFila({ etiqueta, activo, onCambiar }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      onClick={() => onCambiar(!activo)}
      className="flex w-full items-center justify-between gap-2 rounded-xl px-1.5 py-1 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50"
    >
      <span
        className={`text-xs font-semibold ${
          activo
            ? "text-ink dark:text-white"
            : "text-ink-muted dark:text-slate-300"
        }`}
      >
        {etiqueta}
      </span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          activo
            ? "bg-brand-navy dark:bg-brand-cyan"
            : "bg-slate-200 dark:bg-slate-700"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${
            activo ? "translate-x-[18px]" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}

function SeccionLista({
  titulo,
  etiquetaTodos,
  opciones,
  conteos,
  valorTodos,
  valor,
  onCambiar,
  abiertaPorDefecto = true,
}) {
  const [abierta, setAbierta] = useState(abiertaPorDefecto);
  const [filtroTexto, setFiltroTexto] = useState("");

  if (opciones.length <= 1) return null;

  const q = filtroTexto.trim().toLowerCase();
  const filtradas = q
    ? opciones.filter(
        (o) => o === valorTodos || o.toLowerCase().includes(q)
      )
    : opciones;

  return (
    <div className="py-4">
      <button
        type="button"
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-ink-faint dark:text-slate-400">
          {titulo}
          {valor !== valorTodos && (
            <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" />
          )}
        </span>
        <ChevronDown
          size={14}
          className={`text-ink-faint transition-transform dark:text-slate-400 ${
            abierta ? "rotate-180" : ""
          }`}
        />
      </button>

      {abierta && (
        <div className="mt-3">
          {opciones.length > 7 && (
            <div className="relative mb-2">
              <Search
                size={13}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint dark:text-slate-500"
              />
              <input
                value={filtroTexto}
                onChange={(e) => setFiltroTexto(e.target.value)}
                placeholder={`Filtrar ${titulo.toLowerCase()}…`}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs text-ink placeholder:text-ink-faint focus:border-brand-navy focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:border-brand-cyan"
              />
            </div>
          )}

          <div className="flex max-h-56 flex-col gap-1 overflow-y-auto pr-1">
            {filtradas.map((o) => {
              const activo = valor === o;
              const cantidad = o === valorTodos ? null : conteos[o];
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => onCambiar(o)}
                  className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                    activo
                      ? "bg-brand-navy font-bold text-white shadow-sm dark:bg-brand-cyan dark:text-ink"
                      : "font-medium text-ink-muted hover:bg-slate-100/90 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {activo && <Check size={12} className="shrink-0" />}
                    <span className="truncate">
                      {o === valorTodos ? etiquetaTodos : o}
                    </span>
                  </span>
                  {cantidad != null && (
                    <span
                      className={`tabular shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        activo
                          ? "bg-white/20 text-white dark:bg-ink/15 dark:text-ink"
                          : "bg-slate-100 text-ink-faint dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {cantidad}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
