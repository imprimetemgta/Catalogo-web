"use client";

import { useRef, useState } from "react";
import {
  Sparkles,
  Flame,
  ChevronLeft,
  ChevronRight,
  Plus,
  ArrowRight,
} from "lucide-react";
import BloqueCashea from "./BloqueCashea";
import { esAConsultar, topeCarrito } from "@/lib/existencia";

/**
 * Vitrina de portada: muestra al entrar Ofertas/Combos y Recién Llegados
 * con pestañas directas y soporte claro/oscuro automático.
 */
export default function SeccionNuevos({
  productosNuevos,
  productosOfertas,
  nivelCashea,
  imgFallo,
  onImgFallo,
  onAbrirDetalle,
  onAgregar,
  onVerTodosNuevos,
  onVerOfertas,
}) {
  const scrollerRef = useRef(null);
  const tieneOfertas = productosOfertas && productosOfertas.length > 0;
  const [pestana, setPestana] = useState("nuevos");

  const lista =
    pestana === "ofertas" && tieneOfertas ? productosOfertas : productosNuevos;

  if (!lista || lista.length === 0) return null;

  const desplazar = (dir) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPestana("nuevos")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition sm:text-sm ${
              pestana === "nuevos" || !tieneOfertas
                ? "bg-brand-navy text-white shadow-sm dark:bg-brand-cyan dark:text-ink"
                : "bg-white text-ink-muted ring-1 ring-slate-200 hover:text-brand-navy dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-brand-cyan"
            }`}
          >
            <Sparkles size={15} />
            Recién llegados
          </button>
          {tieneOfertas && (
            <button
              type="button"
              onClick={() => setPestana("ofertas")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition sm:text-sm ${
                pestana === "ofertas"
                  ? "bg-brand-magenta text-white shadow-sm"
                  : "bg-white text-ink-muted ring-1 ring-slate-200 hover:text-brand-magentaDeep dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-pink-400"
              }`}
            >
              <Flame size={15} />
              Ofertas y combos
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={
              pestana === "ofertas" && tieneOfertas
                ? onVerOfertas
                : onVerTodosNuevos
            }
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-navy hover:underline dark:text-brand-cyan"
          >
            Ver todos
            <ArrowRight size={14} />
          </button>
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={() => desplazar(-1)}
              aria-label="Desplazar a la izquierda"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-ink transition hover:border-brand-navy/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => desplazar(1)}
              aria-label="Desplazar a la derecha"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-ink transition hover:border-brand-navy/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-2"
      >
        {lista.map((p) => {
          const consultar = esAConsultar(p);
          const agotado = !consultar && p.existencia <= 0;
          const tope = topeCarrito(p);

          return (
            <article
              key={p.codigo}
              className="group flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-navy/40 hover:shadow-md dark:border-slate-800 dark:bg-[#111827] dark:hover:border-brand-cyan/50 sm:w-60"
            >
              <button
                type="button"
                onClick={() => onAbrirDetalle(p)}
                className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f4f6fb] p-3 text-center dark:bg-[#182235]"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-navy/40 dark:text-slate-500">
                  {p.marca || "Imprimete"}
                </span>
                {p.imagen && !imgFallo[p.codigo] && (
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    onError={() => onImgFallo(p.codigo)}
                  />
                )}
                <span
                  className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm ${
                    pestana === "ofertas" && tieneOfertas
                      ? "bg-brand-magenta"
                      : "bg-brand-cyan"
                  }`}
                >
                  {pestana === "ofertas" && tieneOfertas ? "Destacado" : "Nuevo"}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
                <button
                  type="button"
                  onClick={() => onAbrirDetalle(p)}
                  className="line-clamp-2 text-left text-xs font-bold leading-snug text-ink transition group-hover:text-brand-navy dark:text-slate-100 dark:group-hover:text-brand-cyan sm:text-sm"
                >
                  {p.nombre}
                </button>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="tabular font-mono text-lg font-extrabold text-brand-navy dark:text-white">
                    ${p.precio.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    disabled={agotado}
                    onClick={() => onAgregar(p.codigo, tope)}
                    aria-label={`Agregar ${p.nombre} al carrito`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white transition hover:bg-brand-magenta disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:bg-brand-cyan dark:text-ink dark:hover:bg-brand-magenta dark:hover:text-white dark:disabled:bg-slate-800 dark:disabled:text-slate-600"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {!agotado && (
                  <div className="mt-auto">
                    <BloqueCashea
                      precio={p.precio}
                      nivelCashea={nivelCashea}
                      compacto
                      onClick={() => onAbrirDetalle(p)}
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
