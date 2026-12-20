"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { BANNERS_PROMO } from "@/lib/banners";

const TEMAS = {
  navy: {
    fondo: "bg-brand-navy text-white",
    barra: "from-brand-cyan via-brand-magenta to-brand-yellow",
    badge: "bg-white/15 text-brand-yellow ring-1 ring-white/20",
    cta: "bg-brand-yellow text-ink hover:brightness-95",
    ctaSec: "bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/20",
  },
  cyan: {
    fondo: "bg-[#152d6b] text-white",
    barra: "from-brand-yellow via-brand-cyan to-brand-magenta",
    badge: "bg-[#FFE600] text-ink",
    cta: "bg-[#FFE600] text-ink hover:brightness-95",
    ctaSec: "bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/20",
  },
  magenta: {
    fondo: "bg-[#213B86] text-white",
    barra: "from-brand-magenta via-brand-yellow to-brand-cyan",
    badge: "bg-brand-magenta text-white",
    cta: "bg-white text-brand-navy hover:bg-slate-100",
    ctaSec: "bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/20",
  },
};

export default function CarruselBanners({ onAccion }) {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);

  const total = BANNERS_PROMO.length;

  useEffect(() => {
    if (pausado || total <= 1) return;
    const id = setInterval(() => {
      setIndice((i) => (i + 1) % total);
    }, 6500);
    return () => clearInterval(id);
  }, [pausado, total]);

  if (total === 0) return null;

  const actual = BANNERS_PROMO[indice];
  const estilo = TEMAS[actual.tema] || TEMAS.navy;

  const anterior = () => setIndice((i) => (i - 1 + total) % total);
  const siguiente = () => setIndice((i) => (i + 1) % total);

  return (
    <section
      aria-label="Promociones destacadas"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      className="mx-auto max-w-7xl px-4 pt-6"
    >
      <div
        className={`relative overflow-hidden rounded-3xl shadow-md ${estilo.fondo}`}
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${estilo.barra}`} />

        {actual.imagen && (
          <>
            <img
              src={actual.imagen}
              alt={actual.titulo}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14161f]/90 via-[#14161f]/60 to-transparent" />
          </>
        )}

        <div className="relative z-10 flex flex-col items-start justify-between gap-4 px-5 py-5 sm:gap-6 sm:px-9 sm:py-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            {actual.badge && (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider sm:px-3 sm:py-1 sm:text-[11px] ${estilo.badge}`}
              >
                {actual.badge}
              </span>
            )}

            <h1 className="mt-2.5 text-xl font-extrabold leading-tight tracking-tight sm:mt-3 sm:text-3xl">
              {actual.titulo}
            </h1>

            <p className="mt-1.5 line-clamp-2 max-w-xl text-xs leading-relaxed text-white/85 sm:mt-2 sm:line-clamp-none sm:text-sm">
              {actual.subtitulo}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
              {actual.cta && (
                <button
                  type="button"
                  onClick={() => onAccion(actual.cta.accion)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold shadow-sm transition sm:px-4 sm:py-2.5 sm:text-sm ${estilo.cta}`}
                >
                  {actual.cta.etiqueta}
                  <ArrowRight size={15} />
                </button>
              )}
              {actual.ctaSecundario && (
                <button
                  type="button"
                  onClick={() => onAccion(actual.ctaSecundario.accion)}
                  className={`hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:inline-flex ${estilo.ctaSec}`}
                >
                  {actual.ctaSecundario.etiqueta}
                </button>
              )}
            </div>
          </div>

          {/* Ícono oficial de Imprimete (aro CMYK + "p" negra en el centro) con movimiento suave */}
          {!actual.imagen && (
            <div className="hidden shrink-0 md:flex md:items-center md:justify-center md:pr-6">
              <div className="icono-imprimete-flota flex h-36 w-36 items-center justify-center rounded-full bg-white p-5 shadow-xl ring-4 ring-white/15 lg:h-40 lg:w-40">
                <img
                  src="/favicon-imprimete.png"
                  alt="Ícono oficial de Imprimete C.A."
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          )}
        </div>

        {total > 1 && (
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 py-2.5 sm:px-9">
            <div className="flex items-center gap-1.5">
              {BANNERS_PROMO.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setIndice(i)}
                  aria-label={`Ver banner ${i + 1}: ${b.titulo}`}
                  className={`h-2 rounded-full transition-all ${
                    i === indice
                      ? "w-7 bg-[#FFE600]"
                      : "w-2 bg-white/35 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={anterior}
                aria-label="Banner anterior"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={siguiente}
                aria-label="Siguiente banner"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
