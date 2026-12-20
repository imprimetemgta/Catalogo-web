"use client";

import { useEffect, useState } from "react";
import { X, ArrowLeft, Plus, Minus, Sparkles, Truck } from "lucide-react";
import IconoWhatsApp from "./IconoWhatsApp";
import IconoCashea from "./IconoCashea";
import { NIVELES_CASHEA, calcularCashea } from "@/lib/cashea";
import { formatBs, formatFechaTasa } from "@/lib/moneda";
import { esAConsultar, topeCarrito } from "@/lib/existencia";
import { urlWhatsApp } from "@/lib/tienda";

const cacheDescripciones = new Map();

function modeloValido(modelo) {
  const m = (modelo || "").trim();
  if (!m) return null;
  if (/^(rend\s*:\s*)?(n\/a|na|s\/n|ninguno|no aplica|-+)$/i.test(m)) {
    return null;
  }
  return m;
}

export default function ModalProducto({
  producto: p,
  enCarrito,
  tasaBcv,
  tasaFecha,
  nivelCashea,
  setNivelCashea,
  imgFallo,
  onImgFallo,
  onCerrar,
  onAgregar,
  onCambiar,
}) {
  const [descripcion, setDescripcion] = useState(null);
  const [cargandoDesc, setCargandoDesc] = useState(false);

  useEffect(() => {
    if (!p) return;
    const alEscape = (e) => {
      if (e.key === "Escape") onCerrar();
    };
    document.addEventListener("keydown", alEscape);
    return () => document.removeEventListener("keydown", alEscape);
  }, [p, onCerrar]);

  useEffect(() => {
    if (!p) return;
    if (cacheDescripciones.has(p.codigo)) {
      setDescripcion(cacheDescripciones.get(p.codigo));
      setCargandoDesc(false);
      return;
    }

    let cancelado = false;
    setDescripcion(null);
    setCargandoDesc(true);

    fetch(`/api/productos/${encodeURIComponent(p.codigo)}/descripcion`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelado || !data) return;
        cacheDescripciones.set(p.codigo, data);
        setDescripcion(data);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelado) setCargandoDesc(false);
      });

    return () => {
      cancelado = true;
    };
  }, [p]);

  if (!p) return null;

  const consultar = esAConsultar(p);
  const agotado = !consultar && p.existencia <= 0;
  const tope = topeCarrito(p);
  const cashea = calcularCashea(p.precio, nivelCashea, { promoCero: false });
  const fechaCorta = formatFechaTasa(tasaFecha);
  const modeloLimpio = modeloValido(p.modelo);

  const msgWhatsApp = `¡Hola! Quisiera consultar por este producto:\n• ${p.nombre} (Código: ${p.codigo}) — $${p.precio.toFixed(2)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={p.nombre}
    >
      <div
        className="scrim-in absolute inset-0 bg-ink/60 backdrop-blur-[2px]"
        onClick={onCerrar}
      />

      {/* Vista única: entra completa en móvil Y en escritorio sin scroll */}
      <div className="relative z-10 flex max-h-[96vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:border dark:border-slate-800 dark:bg-[#111827] sm:rounded-3xl">
        {/* Cabecera estándar: flecha atrás "Volver" + botón X grande y claro */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2.5 dark:border-slate-800 sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Volver al catálogo"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-slate-100 px-3 text-xs font-bold text-ink transition hover:bg-brand-navy hover:text-white dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-brand-cyan dark:hover:text-ink"
            >
              <ArrowLeft size={17} />
              <span>Volver</span>
            </button>

            <span className="tabular hidden rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-ink-muted dark:bg-slate-800 dark:text-slate-300 sm:inline">
              Cód. {p.codigo}
            </span>
            {p.departamento && (
              <span className="truncate rounded-md bg-brand-navy/8 px-2 py-0.5 text-[11px] font-semibold text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
                {p.departamento}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar detalle"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-ink transition hover:border-brand-magenta hover:bg-brand-magenta hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-brand-magenta dark:hover:bg-brand-magenta"
          >
            <X size={21} strokeWidth={2.5} />
          </button>
        </div>

        {/* Contenido (permite scroll solo si la pantalla es muy baja para que nunca recorte nada) */}
        <div className="grid flex-1 gap-3.5 overflow-y-auto p-3.5 sm:gap-5 sm:p-5 md:grid-cols-12 md:items-start">
          {/* Izquierda en escritorio: foto grande + metadatos + delivery */}
          <div className="hidden flex-col gap-2.5 md:col-span-5 md:flex">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-[#f4f6fb] p-4 text-center dark:border-slate-800 dark:bg-[#182235]">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-navy/40 dark:text-slate-500">
                {p.marca || "Imprimete C.A."}
              </span>
              {p.imagen && !imgFallo && (
                <img
                  src={p.imagen}
                  alt={p.nombre}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={onImgFallo}
                />
              )}
            </div>

            {(p.marca || modeloLimpio) && (
              <div
                className={`grid gap-2 text-xs ${
                  p.marca && modeloLimpio ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {p.marca && (
                  <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-900">
                    <span className="block text-[10px] uppercase text-ink-faint dark:text-slate-400">
                      Marca
                    </span>
                    <span className="font-semibold text-ink dark:text-slate-100">
                      {p.marca}
                    </span>
                  </div>
                )}
                {modeloLimpio && (
                  <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-900">
                    <span className="block text-[10px] uppercase text-ink-faint dark:text-slate-400">
                      Modelo / Ref.
                    </span>
                    <span className="font-semibold text-ink dark:text-slate-100">
                      {modeloLimpio}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 rounded-xl border border-brand-cyan/25 bg-brand-cyan/8 px-3 py-2 text-xs font-semibold text-brand-navy dark:border-brand-cyan/30 dark:bg-brand-cyan/10 dark:text-brand-cyan">
              <Truck size={15} className="shrink-0" />
              <span>Delivery disponible · Retiro en tienda</span>
            </div>
          </div>

          {/* Derecha (y vista completa compacta en móvil) */}
          <div className="flex flex-col gap-3 md:col-span-7 md:gap-3.5">
            {/* En móvil: foto compacta al lado del título y precio para ahorrar altura */}
            <div className="flex items-start gap-3 md:block">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-[#f4f6fb] p-2 text-center dark:border-slate-800 dark:bg-[#182235] md:hidden">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-navy/40 dark:text-slate-500">
                  {p.marca || "Imprimete"}
                </span>
                {p.imagen && !imgFallo && (
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={onImgFallo}
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-0.5 flex items-center gap-1.5 text-[10px] font-semibold text-ink-faint dark:text-slate-400 md:hidden">
                  <span className="tabular font-mono">Cód. {p.codigo}</span>
                  {p.marca && <span>· {p.marca}</span>}
                </div>

                <h2 className="text-sm font-bold leading-snug text-ink dark:text-white sm:text-xl">
                  {p.nombre}
                </h2>

                <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                  <span className="tabular font-mono text-2xl font-extrabold text-brand-navy dark:text-white sm:text-3xl">
                    ${p.precio.toFixed(2)}
                  </span>
                  {tasaBcv && (
                    <span className="tabular font-mono text-[11px] font-medium text-ink-muted dark:text-slate-300 sm:text-xs">
                      {formatBs(p.precio * tasaBcv)}
                      {fechaCorta && (
                        <span className="ml-1 hidden font-sans text-[11px] text-ink-faint dark:text-slate-400 sm:inline">
                          (BCV {fechaCorta})
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <p className="mt-0.5 text-[11px] font-semibold sm:mt-1 sm:text-xs">
                  {consultar ? (
                    <span className="text-brand-magentaDeep dark:text-pink-400">
                      A consultar con asesor
                    </span>
                  ) : agotado ? (
                    <span className="text-brand-magentaDeep dark:text-pink-400">
                      Temporalmente agotado
                    </span>
                  ) : (
                    <span className="text-emerald-700 dark:text-emerald-400">
                      Disponible ({p.existencia} und.)
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Calculadora Cashea compacta */}
            {cashea && !agotado && (
              <div className="overflow-hidden rounded-2xl border border-[#e6cf00] bg-white shadow-sm dark:border-[#FFE600]/40 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-2 bg-[#FFE600] px-3 py-1.5 text-[#14161f] sm:px-3.5 sm:py-2">
                  <IconoCashea />
                  <span className="text-[10px] font-bold sm:text-[11px]">
                    Inicial según nivel · 3 cuotas sin interés
                  </span>
                </div>

                <div className="p-2.5 sm:p-3">
                  <div className="grid grid-cols-6 gap-1">
                    {NIVELES_CASHEA.map((item) => {
                      const activo = nivelCashea === item.nivel;
                      return (
                        <button
                          key={item.nivel}
                          type="button"
                          onClick={() => setNivelCashea(item.nivel)}
                          className={`rounded-lg py-1 text-center text-[11px] font-bold transition ${
                            activo
                              ? "bg-[#FFE600] text-[#14161f] shadow-sm"
                              : "bg-slate-100 text-ink-muted hover:bg-[#FFE600]/30 hover:text-ink dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          Nv.{item.nivel}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-2 grid grid-cols-2 divide-x divide-slate-200 rounded-xl bg-slate-50 px-3 py-2 dark:divide-slate-800 dark:bg-slate-950/60">
                    <div className="pr-2.5">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-ink-faint dark:text-slate-400">
                        Inicial ({cashea.porcentajeInicial}%)
                      </span>
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="tabular font-mono text-lg font-extrabold text-ink dark:text-white sm:text-xl">
                          ${cashea.inicialUsd.toFixed(2)}
                        </span>
                        {tasaBcv && (
                          <span className="tabular hidden font-mono text-[10px] text-ink-muted dark:text-slate-400 sm:inline">
                            {formatBs(cashea.inicialUsd * tasaBcv)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="pl-2.5">
                      <span className="block text-[10px] font-semibold uppercase tracking-wide text-ink-faint dark:text-slate-400">
                        {cashea.cuotas} cuotas c/14d
                      </span>
                      <span className="tabular font-mono text-lg font-extrabold text-brand-navy dark:text-brand-cyan sm:text-xl">
                        ${cashea.cuotaUsd.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Descripción breve + indicador de delivery en móvil */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/70 sm:px-3.5 sm:py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-brand-navy dark:text-brand-cyan">
                  <Sparkles size={13} className="text-brand-magenta" />
                  Descripción
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-cyan md:hidden">
                  <Truck size={12} />
                  Delivery disponible
                </span>
                {descripcion && (
                  <span className="hidden text-[10px] font-medium text-ink-faint dark:text-slate-400 md:inline">
                    {descripcion.origen === "ia" ||
                    descripcion.origen === "cache"
                      ? "IA"
                      : "Automática"}
                  </span>
                )}
              </div>

              {cargandoDesc && (
                <div className="mt-1.5 space-y-1.5">
                  <div className="h-3 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-3 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              )}

              {!cargandoDesc && descripcion && (
                <p className="mt-1 text-xs leading-relaxed text-ink dark:text-slate-200">
                  {descripcion.resumen}
                </p>
              )}
            </div>

            {/* Acciones siempre en la misma fila para no ocupar doble altura */}
            <div className="flex items-center gap-2">
              {enCarrito === 0 ? (
                <button
                  type="button"
                  disabled={agotado}
                  onClick={() => onAgregar(p.codigo, tope)}
                  className="flex-1 rounded-xl bg-brand-navy px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-brand-magenta disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 dark:bg-brand-cyan dark:text-ink dark:hover:bg-brand-magenta dark:hover:text-white sm:text-sm"
                >
                  {agotado ? "Sin stock" : "Agregar al pedido"}
                </button>
              ) : (
                <div className="flex flex-1 items-center justify-between rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => onCambiar(p.codigo, -1, tope)}
                    aria-label="Quitar una unidad"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ink shadow-sm dark:bg-slate-900 dark:text-white"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="tabular text-xs font-bold text-ink dark:text-white sm:text-sm">
                    {enCarrito} en pedido
                  </span>
                  <button
                    type="button"
                    onClick={() => onCambiar(p.codigo, 1, tope)}
                    disabled={enCarrito >= tope}
                    aria-label="Agregar una unidad"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ink shadow-sm disabled:opacity-40 dark:bg-slate-900 dark:text-white"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              )}

              <a
                href={urlWhatsApp(msgWhatsApp)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-3 text-xs font-bold text-emerald-800 transition hover:bg-[#25D366]/20 dark:text-emerald-300 sm:px-4 sm:text-sm"
              >
                <IconoWhatsApp size={17} className="text-[#25D366]" />
                <span>Consultar</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
