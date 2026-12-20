"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const STORAGE_KEY_TEMA = "imprimete_tema";

/**
 * Botón para alternar entre tema claro y oscuro.
 * Respeta la preferencia del dispositivo por defecto y recuerda la elección manual.
 */
export default function BotonTema() {
  const [oscuro, setOscuro] = useState(false);
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    setOscuro(document.documentElement.classList.contains("dark"));
    setMontado(true);
  }, []);

  const alternar = () => {
    const siguiente = !oscuro;
    setOscuro(siguiente);
    document.documentElement.classList.toggle("dark", siguiente);
    try {
      window.localStorage.setItem(
        STORAGE_KEY_TEMA,
        siguiente ? "dark" : "light"
      );
    } catch {
      // Ignorar si no hay acceso a localStorage
    }
  };

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={
        oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
      }
      title={oscuro ? "Tema claro" : "Tema oscuro"}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink transition hover:border-brand-navy/40 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-brand-yellow dark:hover:border-brand-cyan"
    >
      {montado ? (
        oscuro ? (
          <Sun size={17} />
        ) : (
          <Moon size={17} />
        )
      ) : (
        <Moon size={17} className="opacity-0" />
      )}
    </button>
  );
}
