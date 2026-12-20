"use client";

import Link from "next/link";
import {
  MapPin,
  Clock,
  BadgePercent,
  PackageCheck,
  Truck,
  Mail,
} from "lucide-react";
import IconoWhatsApp from "./IconoWhatsApp";
import { TIENDA, urlWhatsApp } from "@/lib/tienda";

export default function FooterTienda({
  departamentosDestacados = [],
  onSeleccionarDepartamento,
}) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f1524]">
      {/* Franja CMYK firma visual de Imprimete */}
      <div className="grid h-1 w-full grid-cols-4">
        <div className="bg-brand-navy" />
        <div className="bg-brand-cyan" />
        <div className="bg-brand-magenta" />
        <div className="bg-brand-yellow" />
      </div>

      {/* Franja de confianza con Delivery destacado */}
      <div className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800/80 dark:bg-[#0b0f19]/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 lg:grid-cols-4">
          <Beneficio
            icono={<Truck size={20} className="text-brand-cyan" />}
            titulo="Delivery disponible"
            texto="Envío rápido hasta tu oficina u hogar, o retiro en tienda."
          />
          <Beneficio
            icono={<BadgePercent size={20} className="text-brand-amberDeep dark:text-brand-yellow" />}
            titulo="Cuotas con Cashea"
            texto="Inicial según tu nivel y 3 cuotas sin interés."
          />
          <Beneficio
            icono={<PackageCheck size={20} className="text-brand-navy dark:text-brand-cyan" />}
            titulo="Amplia variedad"
            texto="Tóner, tintas, repuestos y combos listos para entrega."
          />
          <Beneficio
            icono={<IconoWhatsApp size={20} className="text-[#25D366]" />}
            titulo="Atención directa"
            texto="Asesoría inmediata y cierre de pedido por WhatsApp."
          />
        </div>
      </div>

      {/* Columnas principales */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1.5">
            <img
              src="/logo-imprimete-lockup.png"
              alt={TIENDA.nombre}
              className="h-9 w-auto object-contain"
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-slate-400">
            {TIENDA.descripcionCorta}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={urlWhatsApp("¡Hola! Quisiera información sobre sus productos.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp px-3.5 py-2 text-xs font-bold text-white transition hover:brightness-95"
            >
              <IconoWhatsApp size={15} />
              WhatsApp
            </a>
            <a
              href={TIENDA.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-brand-navy/40 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-cyan"
            >
              Instagram {TIENDA.instagram}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy dark:text-brand-cyan">
            Categorías
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted dark:text-slate-400">
            {departamentosDestacados.slice(0, 6).map((depto) => (
              <li key={depto}>
                <button
                  type="button"
                  onClick={() => onSeleccionarDepartamento?.(depto)}
                  className="text-left transition hover:text-brand-navy dark:hover:text-brand-cyan"
                >
                  {depto}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy dark:text-brand-cyan">
            Información y políticas
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-muted dark:text-slate-400">
            <li>
              <Link
                href="/privacidad"
                className="transition hover:text-brand-navy dark:hover:text-brand-cyan"
              >
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link
                href="/privacidad#cookies"
                className="transition hover:text-brand-navy dark:hover:text-brand-cyan"
              >
                Política de cookies
              </Link>
            </li>
            <li>
              <Link
                href="/privacidad#cashea"
                className="transition hover:text-brand-navy dark:hover:text-brand-cyan"
              >
                Condiciones de pago y Cashea
              </Link>
            </li>
            <li>
              <Link
                href="/privacidad#seguridad"
                className="transition hover:text-brand-navy dark:hover:text-brand-cyan"
              >
                Seguridad y protección de datos
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy dark:text-brand-cyan">
            Contacto y horario
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-ink-muted dark:text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-brand-navy dark:text-brand-cyan" />
              <span>{TIENDA.ubicacion}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="mt-0.5 shrink-0 text-brand-navy dark:text-brand-cyan" />
              <span>{TIENDA.horario}</span>
            </li>
            <li className="flex items-start gap-2">
              <Truck size={16} className="mt-0.5 shrink-0 text-brand-magenta" />
              <span>Delivery disponible y retiro en tienda</span>
            </li>
            <li className="flex items-start gap-2">
              <IconoWhatsApp
                size={16}
                className="mt-0.5 shrink-0 text-[#25D366]"
              />
              <span>{TIENDA.whatsappMostrar}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail
                size={16}
                className="mt-0.5 shrink-0 text-brand-navy dark:text-brand-cyan"
              />
              <a
                href={`mailto:${TIENDA.correo}`}
                className="break-all transition hover:text-brand-navy dark:hover:text-brand-cyan"
              >
                {TIENDA.correo}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Pie legal */}
      <div className="border-t border-slate-100 bg-slate-50/70 dark:border-slate-800/80 dark:bg-[#0b0f19]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-ink-faint dark:text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {TIENDA.nombre}. Todos los derechos reservados.</p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            Powered by APOFIS &amp; A2SOFTWAY
          </p>
        </div>
      </div>
    </footer>
  );
}

function Beneficio({ icono, titulo, texto }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-900 dark:ring-slate-800">
        {icono}
      </div>
      <div>
        <p className="text-xs font-bold text-ink dark:text-white sm:text-sm">
          {titulo}
        </p>
        <p className="mt-0.5 text-xs leading-snug text-ink-muted dark:text-slate-400">
          {texto}
        </p>
      </div>
    </div>
  );
}
