"use client";

import { useEffect, useRef, useState } from "react";
import {
  ShoppingCart,
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Truck,
} from "lucide-react";
import IconoWhatsApp from "./IconoWhatsApp";
import IconoCashea from "./IconoCashea";
import BotonTema from "./BotonTema";
import { NIVELES_CASHEA, obtenerNivelCashea } from "@/lib/cashea";
import { formatFechaTasa } from "@/lib/moneda";
import { TIENDA, urlWhatsApp } from "@/lib/tienda";

const SUGERENCIAS_BUSQUEDA = [
  "Tóner",
  "Tinta",
  "Combo",
  "Cilindro",
  "Epson",
  "HP",
  "Canon",
];

export default function HeaderTienda({
  busqueda,
  setBusqueda,
  totalResultados,
  departamentosDestacados,
  departamento,
  onSeleccionarDepartamento,
  masNuevos,
  onToggleNuevos,
  filtrosActivos,
  onAbrirFiltros,
  onAbrirCarrito,
  totalUnidades,
  totalUsd,
  tasaBcv,
  tasaFecha,
  nivelCashea,
  setNivelCashea,
  menuCasheaAbierto,
  setMenuCasheaAbierto,
  onIrInicio,
}) {
  const casheaRef = useRef(null);
  const inputRef = useRef(null);
  const searchBoxRef = useRef(null);
  const catScrollRef = useRef(null);
  const dragState = useRef({ activo: false, startX: 0, scrollLeft: 0, movio: false });

  const [busquedaEnfocada, setBusquedaEnfocada] = useState(false);
  const infoNivel = obtenerNivelCashea(nivelCashea);
  const fechaCorta = formatFechaTasa(tasaFecha);

  // Atajo de teclado "/" para enfocar el buscador como en apps modernas
  useEffect(() => {
    const alTecla = (e) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setMenuCasheaAbierto(false);
        setBusquedaEnfocada(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", alTecla);
    return () => document.removeEventListener("keydown", alTecla);
  }, [setMenuCasheaAbierto]);

  useEffect(() => {
    const alClickFuera = (e) => {
      if (casheaRef.current && !casheaRef.current.contains(e.target)) {
        setMenuCasheaAbierto(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setBusquedaEnfocada(false);
      }
    };
    document.addEventListener("mousedown", alClickFuera);
    return () => document.removeEventListener("mousedown", alClickFuera);
  }, [setMenuCasheaAbierto]);

  // Deslizar categorías con botones o arrastrando con el mouse/dedo
  const desplazarCategorias = (dir) => {
    catScrollRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  const iniciarArrastre = (e) => {
    const el = catScrollRef.current;
    if (!el) return;
    dragState.current = {
      activo: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      movio: false,
    };
  };

  const moverArrastre = (e) => {
    if (!dragState.current.activo) return;
    const el = catScrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragState.current.startX;
    if (Math.abs(delta) > 5) dragState.current.movio = true;
    el.scrollLeft = dragState.current.scrollLeft - delta;
  };

  const terminarArrastre = () => {
    dragState.current.activo = false;
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0b0f19]/90">
      {/* Franja CMYK firma visual de Imprimete */}
      <div className="grid h-1 w-full grid-cols-4">
        <div className="bg-brand-cyan" />
        <div className="bg-brand-magenta" />
        <div className="bg-brand-yellow" />
        <div className="bg-brand-navy" />
      </div>

      {/* Barra superior informativa: compacta en móvil (1 sola línea) */}
      <div className="bg-brand-navy text-white dark:bg-[#101c42]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-xs">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-yellow">
              <Truck size={13} />
              <span className="sm:hidden">Delivery</span>
              <span className="hidden sm:inline">Delivery disponible</span>
            </span>
            {tasaBcv && (
              <span className="tabular inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/12 px-2 py-0.5 font-mono text-[10px] text-white/95 sm:px-2.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                BCV: Bs. {tasaBcv.toFixed(2)}
                {fechaCorta && (
                  <span className="hidden text-white/70 md:inline">
                    · {fechaCorta}
                  </span>
                )}
              </span>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            {/* Selector de nivel Cashea en barra superior (en móvil vive en el botón flotante para no saturar) */}
            <div ref={casheaRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setMenuCasheaAbierto((v) => !v)}
                aria-expanded={menuCasheaAbierto}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE600] px-2.5 py-0.5 text-[11px] font-extrabold text-[#14161f] transition hover:brightness-95"
              >
                <IconoCashea className="text-[12px]" />
                <span className="opacity-85">
                  {infoNivel.etiqueta} ({infoNivel.inicialPct}%)
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform ${
                    menuCasheaAbierto ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuCasheaAbierto && (
                <div className="absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3.5 text-ink shadow-xl dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#FFE600] px-2 py-0.5">
                      <IconoCashea size={14} />
                    </span>
                    <span className="text-[11px] font-semibold text-ink-muted dark:text-slate-400">
                      3 cuotas sin interés
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink-muted dark:text-slate-400">
                    Elige tu nivel para ver tu inicial estimada en cada producto.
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
                            setMenuCasheaAbierto(false);
                          }}
                          className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                            activo
                              ? "border-[#e6cf00] bg-[#FFE600] text-[#14161f] shadow-sm"
                              : "border-slate-200 bg-slate-50 text-ink hover:border-[#FFE600] dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-[#FFE600]"
                          }`}
                        >
                          <span>{item.etiqueta}</span>
                          <span
                            className={`tabular font-mono text-[11px] font-bold ${
                              activo
                                ? "text-[#14161f]"
                                : "text-ink-muted dark:text-slate-400"
                            }`}
                          >
                            {item.inicialPct}%
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 text-[10px] leading-snug text-ink-faint dark:text-slate-400">
                    Cálculo referencial según tu nivel vigente en la app Cashea.
                  </p>
                </div>
              )}
            </div>

            <a
              href={urlWhatsApp("¡Hola! Tengo una consulta sobre el catálogo.")}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 text-white/90 transition hover:text-brand-yellow md:inline-flex"
            >
              <IconoWhatsApp size={14} className="text-[#25D366]" />
              <span>{TIENDA.whatsappMostrar}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Fila principal: compacta en móvil */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3 md:flex-nowrap md:gap-5">
        <button
          type="button"
          onClick={onIrInicio}
          className="h-8 shrink-0 rounded-xl px-1 transition hover:opacity-90 dark:bg-white/95 dark:px-2 dark:py-0.5 sm:h-10 sm:dark:px-2.5 sm:dark:py-1"
          aria-label="Ir al inicio de Imprimete"
        >
          <img
            src="/logo-imprimete-lockup.png"
            alt="Imprimete C.A."
            className="h-full w-auto object-contain"
          />
        </button>

        {/* Buscador principal limpio con enfoque en azul Imprimete */}
        <div ref={searchBoxRef} className="relative order-3 w-full md:order-2 md:flex-1">
          <div
            className={`relative flex items-center rounded-2xl border bg-slate-50/90 transition-colors duration-200 dark:bg-[#111827] ${
              busquedaEnfocada || busqueda
                ? "border-brand-navy bg-white shadow-sm ring-2 ring-brand-navy/10 dark:border-brand-cyan dark:ring-brand-cyan/15"
                : "border-slate-200/90 hover:border-brand-navy/40 dark:border-slate-700/80 dark:hover:border-brand-cyan/50"
            }`}
          >
            <span
              className={`ml-2.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition-colors ${
                busquedaEnfocada
                  ? "bg-brand-navy text-white dark:bg-brand-cyan dark:text-ink"
                  : "bg-slate-200/70 text-ink-muted dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              <Search size={15} />
            </span>

            <input
              ref={inputRef}
              value={busqueda}
              onFocus={() => setBusquedaEnfocada(true)}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar tóner, tintas, combos, marca o código…"
              className="w-full bg-transparent py-2.5 pl-3 pr-24 text-sm font-medium text-ink placeholder:text-ink-faint dark:text-slate-100 dark:placeholder:text-slate-500"
            />

            <div className="absolute right-2.5 flex items-center gap-1.5">
              {busqueda ? (
                <>
                  <span className="tabular hidden rounded-full bg-brand-navy/10 px-2 py-0.5 font-mono text-[11px] font-bold text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan sm:inline">
                    {totalResultados}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBusqueda("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Limpiar búsqueda"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200/80 text-ink-muted transition hover:bg-brand-magenta hover:text-white dark:bg-slate-800 dark:text-slate-300"
                  >
                    <X size={13} />
                  </button>
                </>
              ) : (
                <kbd className="hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-faint dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 sm:inline">
                  /
                </kbd>
              )}
            </div>
          </div>

          {/* Sugerencias rápidas al enfocar el buscador */}
          {busquedaEnfocada && !busqueda && (
            <div className="animate-fade-slide-down absolute left-0 right-0 top-full z-40 mt-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-[#111827]/95">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-ink-faint dark:text-slate-400">
                Búsquedas rápidas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGERENCIAS_BUSQUEDA.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setBusqueda(sug);
                      setBusquedaEnfocada(false);
                    }}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-ink transition hover:border-brand-navy hover:bg-brand-navy hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-brand-cyan dark:hover:bg-brand-cyan dark:hover:text-ink"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Botones derecha: tema claro/oscuro + filtros + carrito */}
        <div className="order-2 ml-auto flex shrink-0 items-center gap-2.5 md:order-3 md:ml-0">
          <BotonTema />

          <button
            type="button"
            onClick={onAbrirFiltros}
            aria-label={
              filtrosActivos > 0
                ? `Abrir filtros, ${filtrosActivos} activos`
                : "Abrir filtros"
            }
            className="relative flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-ink transition hover:border-brand-navy/40 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-brand-cyan xl:hidden"
          >
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">Filtros</span>
            {filtrosActivos > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-magenta px-1 text-[11px] font-bold text-white">
                {filtrosActivos}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onAbrirCarrito}
            aria-label={
              totalUnidades > 0
                ? `Abrir carrito, ${totalUnidades} unidades`
                : "Abrir carrito"
            }
            className="relative flex items-center gap-2 rounded-xl bg-brand-navy px-3.5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-magenta"
          >
            <ShoppingCart size={17} />
            <span className="hidden sm:inline">
              {totalUnidades > 0 ? `$${totalUsd.toFixed(2)}` : "Pedido"}
            </span>
            {totalUnidades > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-yellow px-1.5 text-[11px] font-extrabold text-ink">
                {totalUnidades}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Barra de categorías deslizable con aire limpio */}
      <div className="border-t border-slate-100 bg-slate-50/80 dark:border-slate-800/80 dark:bg-[#0f1524]/80">
        <div className="relative mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 sm:px-4 sm:py-3">
          <button
            type="button"
            onClick={() => desplazarCategorias(-1)}
            aria-label="Deslizar categorías a la izquierda"
            className="z-10 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm transition hover:border-brand-navy hover:text-brand-navy dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan sm:flex"
          >
            <ChevronLeft size={15} />
          </button>

          <div
            ref={catScrollRef}
            onMouseDown={iniciarArrastre}
            onMouseMove={moverArrastre}
            onMouseUp={terminarArrastre}
            onMouseLeave={terminarArrastre}
            className="no-scrollbar flex flex-1 cursor-grab select-none items-center gap-2.5 overflow-x-auto scroll-smooth px-1 py-0.5 active:cursor-grabbing"
          >
            <button
              type="button"
              onClick={() => {
                if (!dragState.current.movio) onSeleccionarDepartamento("Todos");
              }}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                departamento === "Todos" && !masNuevos
                  ? "bg-brand-navy text-white shadow-sm dark:bg-brand-cyan dark:text-ink"
                  : "bg-white text-ink-muted ring-1 ring-slate-200/90 hover:text-brand-navy dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-brand-cyan"
              }`}
            >
              Todo el catálogo
            </button>

            <button
              type="button"
              onClick={() => {
                if (!dragState.current.movio) onToggleNuevos();
              }}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                masNuevos
                  ? "bg-brand-magenta text-white shadow-sm"
                  : "bg-white text-brand-magentaDeep ring-1 ring-brand-magenta/30 hover:bg-brand-magenta/5 dark:bg-slate-900 dark:text-pink-400 dark:ring-brand-magenta/40"
              }`}
            >
              <Sparkles size={12} />
              Recién llegados
            </button>

            {departamentosDestacados.map((depto) => {
              const activo = departamento === depto;
              return (
                <button
                  key={depto}
                  type="button"
                  onClick={() => {
                    if (!dragState.current.movio) onSeleccionarDepartamento(depto);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activo
                      ? "bg-brand-navy text-white shadow-sm dark:bg-brand-cyan dark:text-ink"
                      : "bg-white text-ink-muted ring-1 ring-slate-200/90 hover:text-brand-navy dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:text-brand-cyan"
                  }`}
                >
                  {depto}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => desplazarCategorias(1)}
            aria-label="Deslizar categorías a la derecha"
            className="z-10 ml-1 hidden h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-ink shadow-sm transition hover:border-brand-navy hover:text-brand-navy dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan sm:flex"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
