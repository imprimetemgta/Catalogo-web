"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const STORAGE_KEY_COOKIES = "imprimete_cookies_ok";

/**
 * Aviso discreto de privacidad y almacenamiento local (cookies técnicas).
 * Aparece una sola vez hasta que el visitante hace clic en "Entendido".
 */
export default function AvisoCookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const ok = window.localStorage.getItem(STORAGE_KEY_COOKIES);
      if (!ok) setVisible(true);
    } catch {
      // Sin localStorage
    }
  }, []);

  if (!visible) return null;

  const aceptar = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY_COOKIES, "1");
    } catch {
      // Ignorar
    }
  };

  return (
    <aside
      aria-label="Aviso de privacidad y cookies"
      className="animate-fade-slide-up fixed bottom-4 left-3.5 right-28 z-30 max-w-md rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-[#111827]/95 sm:bottom-5 sm:left-5 sm:right-auto sm:p-4"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-navy/10 text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
          <ShieldCheck size={17} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-ink dark:text-white">
            Privacidad y cookies técnicas
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-ink-muted dark:text-slate-300">
            Solo guardamos preferencias locales (tu tema y nivel de Cashea). No
            usamos rastreadores publicitarios de terceros.{" "}
            <Link
              href="/privacidad#cookies"
              className="font-semibold text-brand-navy underline hover:text-brand-magenta dark:text-brand-cyan"
            >
              Ver política
            </Link>
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={aceptar}
              className="rounded-xl bg-brand-navy px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-brand-magenta dark:bg-brand-cyan dark:text-ink"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
