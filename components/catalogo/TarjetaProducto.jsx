"use client";

import { Plus, Minus, Eye } from "lucide-react";
import BloqueCashea from "./BloqueCashea";
import { formatBs } from "@/lib/moneda";
import { esAConsultar, topeCarrito } from "@/lib/existencia";

export default function TarjetaProducto({
  producto: p,
  vista = "cuadricula",
  enCarrito,
  tasaBcv,
  nivelCashea,
  imgFallo,
  onImgFallo,
  onAbrirDetalle,
  onAgregar,
  onCambiar,
  esNuevo = false,
}) {
  const consultar = esAConsultar(p);
  const agotado = !consultar && p.existencia <= 0;
  const bajo = !consultar && !agotado && p.existencia <= 3;
  const tope = topeCarrito(p);

  if (vista === "lista") {
    return (
      <article className="group flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm transition hover:border-brand-navy/35 hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-brand-cyan/50 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
        <button
          type="button"
          onClick={() => onAbrirDetalle(p)}
          className="relative flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f4f6fb] dark:bg-[#182235] sm:h-24 sm:w-32"
        >
          <span className="px-2 text-center text-[11px] font-bold uppercase tracking-wide text-brand-navy/40 dark:text-slate-500">
            {p.marca || "Imprimete"}
          </span>
          {p.imagen && !imgFallo && (
            <img
              src={p.imagen}
              alt={p.nombre}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
              onError={onImgFallo}
            />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular font-mono text-[11px] text-ink-faint dark:text-slate-400">
              {p.codigo}
            </span>
            {p.departamento && (
              <span className="rounded-md bg-brand-navy/8 px-2 py-0.5 text-[10px] font-bold text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
                {p.departamento}
              </span>
            )}
            {esNuevo && (
              <span className="rounded-md bg-brand-cyan/15 px-2 py-0.5 text-[10px] font-bold text-brand-navy dark:text-brand-cyan">
                Nuevo
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAbrirDetalle(p)}
            className="mt-1 block text-left text-sm font-bold leading-snug text-ink transition hover:text-brand-navy dark:text-slate-100 dark:hover:text-brand-cyan sm:text-base"
          >
            {p.nombre}
          </button>

          <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-xs">
            <EstadoStock
              consultar={consultar}
              agotado={agotado}
              bajo={bajo}
              existencia={p.existencia}
            />
            {!agotado && (
              <div className="w-56">
                <BloqueCashea
                  precio={p.precio}
                  nivelCashea={nivelCashea}
                  compacto
                  onClick={() => onAbrirDetalle(p)}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-2.5 dark:border-slate-800 sm:w-44 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <div className="sm:text-right">
            <p className="tabular font-mono text-xl font-extrabold text-brand-navy dark:text-white">
              ${p.precio.toFixed(2)}
            </p>
            {tasaBcv && (
              <p className="tabular font-mono text-[11px] text-ink-faint dark:text-slate-400">
                {formatBs(p.precio * tasaBcv)}
              </p>
            )}
          </div>

          <div className="w-32 sm:w-full">
            <BotonCarrito
              enCarrito={enCarrito}
              agotado={agotado}
              tope={tope}
              onAgregar={() => onAgregar(p.codigo, tope)}
              onCambiar={(d) => onCambiar(p.codigo, d, tope)}
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-navy/35 hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-brand-cyan/50">
      <button
        type="button"
        onClick={() => onAbrirDetalle(p)}
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f4f6fb] px-3 text-center dark:bg-[#182235]"
      >
        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/40 dark:text-slate-500">
          {p.marca || "Imprimete"}
        </span>
        {p.imagen && !imgFallo && (
          <img
            src={p.imagen}
            alt={p.nombre}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
            onError={onImgFallo}
          />
        )}

        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
          {esNuevo && (
            <span className="rounded-full bg-brand-cyan px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
              Nuevo
            </span>
          )}
          {consultar && (
            <span className="rounded-full bg-brand-magenta px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
              Combo
            </span>
          )}
          {agotado && (
            <span className="rounded-full bg-ink/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Agotado
            </span>
          )}
        </div>

        <span className="absolute bottom-2 right-2 hidden items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-navy opacity-0 shadow-sm transition group-hover:opacity-100 dark:bg-slate-900/95 dark:text-brand-cyan sm:inline-flex">
          <Eye size={12} />
          Ver detalle
        </span>
      </button>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="tabular font-mono text-[10px] text-ink-faint dark:text-slate-400 sm:text-[11px]">
            {p.codigo}
          </span>
          {p.marca && (
            <span className="hidden truncate text-[10px] font-bold uppercase tracking-wide text-brand-navy/60 dark:text-slate-400 sm:inline">
              {p.marca}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAbrirDetalle(p)}
          className="mt-1 line-clamp-2 text-left text-xs font-bold leading-snug text-ink transition group-hover:text-brand-navy dark:text-slate-100 dark:group-hover:text-brand-cyan sm:text-sm"
        >
          {p.nombre}
        </button>

        <div className="mt-2 sm:mt-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span className="tabular font-mono text-base font-extrabold text-brand-navy dark:text-white sm:text-xl">
              ${p.precio.toFixed(2)}
            </span>
            <EstadoStock
              consultar={consultar}
              agotado={agotado}
              bajo={bajo}
              existencia={p.existencia}
            />
          </div>
          {tasaBcv && (
            <p className="tabular font-mono text-[10px] text-ink-faint dark:text-slate-400 sm:text-[11px]">
              {formatBs(p.precio * tasaBcv)}
            </p>
          )}
        </div>

        {!agotado && (
          <BloqueCashea
            precio={p.precio}
            nivelCashea={nivelCashea}
            onClick={() => onAbrirDetalle(p)}
          />
        )}

        <div className="mt-auto pt-2.5 sm:pt-3">
          <BotonCarrito
            enCarrito={enCarrito}
            agotado={agotado}
            tope={tope}
            onAgregar={() => onAgregar(p.codigo, tope)}
            onCambiar={(d) => onCambiar(p.codigo, d, tope)}
          />
        </div>
      </div>
    </article>
  );
}

function EstadoStock({ consultar, agotado, bajo, existencia }) {
  if (consultar) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-magentaDeep dark:text-pink-400">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" />A consultar
      </span>
    );
  }
  if (agotado) {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-faint dark:text-slate-500">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        Agotado
      </span>
    );
  }
  return (
    <span
      className={`tabular inline-flex items-center gap-1 text-[11px] font-semibold ${
        bajo
          ? "text-brand-amberDeep dark:text-brand-yellow"
          : "text-emerald-700 dark:text-emerald-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          bajo ? "bg-brand-amber" : "bg-emerald-500"
        }`}
      />
      {existencia} disp.
    </span>
  );
}

function BotonCarrito({ enCarrito, agotado, tope, onAgregar, onCambiar }) {
  if (enCarrito === 0) {
    return (
      <button
        type="button"
        disabled={agotado}
        onClick={onAgregar}
        className="w-full rounded-xl bg-brand-navy py-2 text-xs font-bold text-white transition hover:bg-brand-magenta disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400 dark:bg-brand-cyan dark:text-ink dark:hover:bg-brand-magenta dark:hover:text-white dark:disabled:bg-slate-800 dark:disabled:text-slate-600 sm:py-2.5 sm:text-sm"
      >
        {agotado ? (
          "Sin stock"
        ) : (
          <>
            <span className="sm:hidden">Agregar</span>
            <span className="hidden sm:inline">Agregar al pedido</span>
          </>
        )}
      </button>
    );
  }
  return (
    <div className="flex items-center justify-between rounded-xl bg-brand-navy/8 p-1 dark:bg-slate-800">
      <button
        type="button"
        onClick={() => onCambiar(-1)}
        aria-label="Quitar una unidad"
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-navy shadow-sm transition hover:bg-brand-navy hover:text-white dark:bg-slate-900 dark:text-brand-cyan dark:hover:bg-brand-cyan dark:hover:text-ink"
      >
        <Minus size={14} />
      </button>
      <span className="tabular text-sm font-extrabold text-brand-navy dark:text-white">
        {enCarrito}
      </span>
      <button
        type="button"
        onClick={() => onCambiar(1)}
        disabled={enCarrito >= tope}
        aria-label="Agregar una unidad"
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-navy shadow-sm transition hover:bg-brand-navy hover:text-white disabled:opacity-40 dark:bg-slate-900 dark:text-brand-cyan dark:hover:bg-brand-cyan dark:hover:text-ink"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
