"use client";

import { useState } from "react";
import {
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
} from "lucide-react";
import IconoWhatsApp from "./IconoWhatsApp";
import IconoCashea from "./IconoCashea";
import { ShimmerButton } from "./MagicUI";
import { calcularCashea } from "@/lib/cashea";
import { formatBs, formatFechaTasa } from "@/lib/moneda";
import { topeCarrito } from "@/lib/existencia";

export default function CarritoDrawer({
  abierto,
  onCerrar,
  items,
  total,
  tasaBcv,
  tasaFecha,
  nivelCashea,
  cambiar,
  quitar,
  enviarWhatsApp,
  enviando,
}) {
  const [incluirCashea, setIncluirCashea] = useState(false);

  if (!abierto) return null;

  const fechaCorta = formatFechaTasa(tasaFecha);
  const cashea = calcularCashea(total, nivelCashea, { promoCero: false });

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <div
        className="scrim-in absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={onCerrar}
      />

      <div className="drawer-arc-in absolute right-0 top-0 flex h-full w-[90%] max-w-md flex-col bg-white shadow-2xl dark:border-l dark:border-slate-800 dark:bg-[#0f1524]">
        <div className="flex items-center justify-between bg-brand-navy px-5 py-4 text-white dark:bg-[#101c42]">
          <div className="flex items-center gap-2.5">
            <ShoppingCart size={18} />
            <div>
              <h2 className="text-base font-bold leading-none">Tu pedido</h2>
              <p className="mt-0.5 text-[11px] text-white/75">
                {items.length === 0
                  ? "Agrega productos para cotizar"
                  : `${items.reduce((s, it) => s + it.cantidad, 0)} unidades seleccionadas`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar carrito"
            className="rounded-full p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                <ShoppingCart size={26} />
              </div>
              <p className="mt-3 text-sm font-semibold text-ink dark:text-white">
                Tu carrito está vacío
              </p>
              <p className="mt-1 max-w-xs text-xs text-ink-muted dark:text-slate-400">
                Agrega los productos que necesitas y coordina retiro en tienda o
                delivery directo por WhatsApp.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((it) => (
                <div
                  key={it.codigo}
                  className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink dark:text-slate-100">
                      {it.nombre}
                    </p>
                    <p className="tabular mt-0.5 font-mono text-[11px] text-ink-faint dark:text-slate-400">
                      {it.codigo} · ${it.precio.toFixed(2)} c/u
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cambiar(it.codigo, -1, topeCarrito(it))}
                        aria-label="Quitar una unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink transition hover:border-brand-navy/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="tabular w-6 text-center text-sm font-bold dark:text-white">
                        {it.cantidad}
                      </span>
                      <button
                        type="button"
                        onClick={() => cambiar(it.codigo, 1, topeCarrito(it))}
                        disabled={it.cantidad >= topeCarrito(it)}
                        aria-label="Agregar una unidad"
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink transition hover:border-brand-navy/40 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        <Plus size={12} />
                      </button>

                      <button
                        type="button"
                        onClick={() => quitar(it.codigo)}
                        aria-label="Eliminar del carrito"
                        className="ml-auto rounded-lg p-1.5 text-ink-faint transition hover:bg-red-50 hover:text-brand-magentaDeep dark:hover:bg-red-950/50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <span className="tabular shrink-0 font-mono text-sm font-bold text-ink dark:text-white">
                    ${(it.precio * it.cantidad).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-[#0b0f19]">
            {cashea && (
              <label className="mb-3.5 flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#e6cf00] bg-[#FFE600] p-3 text-[#14161f]">
                <input
                  type="checkbox"
                  checked={incluirCashea}
                  onChange={(e) => setIncluirCashea(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-[#14161f]"
                />
                <div className="text-xs">
                  <span className="flex items-center gap-1.5 font-extrabold text-[#14161f]">
                    Consultar con <IconoCashea /> (Nivel {cashea.nivel})
                  </span>
                  <span className="tabular mt-0.5 block text-[11px] text-[#14161f]/80">
                    Inicial est. <strong>${cashea.inicialUsd.toFixed(2)}</strong>{" "}
                    + {cashea.cuotas} cuotas de{" "}
                    <strong>${cashea.cuotaUsd.toFixed(2)}</strong>
                  </span>
                </div>
              </label>
            )}

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink-muted dark:text-slate-400">
                Total del pedido
              </span>
              <div className="text-right">
                <span className="tabular font-mono text-xl font-extrabold text-ink dark:text-white">
                  ${total.toFixed(2)}
                </span>
                {tasaBcv && (
                  <p className="tabular font-mono text-xs text-ink-faint dark:text-slate-400">
                    {formatBs(total * tasaBcv)}
                    {fechaCorta && (
                      <span className="ml-1 font-sans">· BCV {fechaCorta}</span>
                    )}
                  </p>
                )}
              </div>
            </div>

            <ShimmerButton
              onClick={() =>
                enviarWhatsApp({
                  incluirCashea,
                  casheaInfo: incluirCashea ? cashea : null,
                })
              }
              disabled={enviando}
              className="mt-4 w-full rounded-xl bg-whatsapp py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-70"
            >
              <IconoWhatsApp size={19} />
              {enviando
                ? "Actualizando tasa BCV…"
                : "Enviar pedido por WhatsApp"}
            </ShimmerButton>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-faint dark:text-slate-400">
              <Truck size={12} className="text-brand-cyan" />
              Coordinamos delivery o retiro en tienda al confirmar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
