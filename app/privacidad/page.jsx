import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import IconoWhatsApp from "@/components/catalogo/IconoWhatsApp";
import { TIENDA, urlWhatsApp } from "@/lib/tienda";

export const metadata = {
  title: `Política de Privacidad — ${TIENDA.nombre}`,
  description:
    "Política de privacidad, tratamiento de datos y condiciones de compra, delivery y Cashea de Imprimete C.A.",
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-[#f6f8fb] text-ink dark:bg-[#0b0f19] dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b0f19]/95">
        <div className="grid h-1 w-full grid-cols-4">
          <div className="bg-brand-cyan" />
          <div className="bg-brand-magenta" />
          <div className="bg-brand-yellow" />
          <div className="bg-brand-navy" />
        </div>
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3.5">
          <Link
            href="/"
            className="h-8 shrink-0 rounded-lg dark:bg-white/95 dark:px-2 dark:py-0.5"
          >
            <img
              src="/logo-imprimete-lockup.png"
              alt={TIENDA.nombre}
              className="h-full w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-brand-navy/40 hover:text-brand-navy dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan"
          >
            <ArrowLeft size={14} />
            Volver a la tienda
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#111827] sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-navy/8 px-3 py-1 text-xs font-bold text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
            <ShieldCheck size={14} />
            Privacidad y condiciones
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink dark:text-white sm:text-3xl">
            Política de Privacidad, Cookies y Seguridad
          </h1>
          <p className="mt-2 text-sm text-ink-muted dark:text-slate-400">
            Última actualización: 2026 · {TIENDA.nombre} (RIF {TIENDA.rif}) ·{" "}
            {TIENDA.ubicacion}
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-ink-muted dark:text-slate-300">
            <section>
              <h2 className="text-base font-bold text-ink dark:text-white">
                1. Información que recopilamos
              </h2>
              <p className="mt-2">
                Nuestro sitio web funciona como una tienda informativa con
                cierre de pedidos por WhatsApp. No exigimos registro de cuenta ni
                almacenamos datos bancarios, tarjetas ni contraseñas de nuestros
                clientes en este sitio.
              </p>
              <p className="mt-2">
                Únicamente guardamos de forma local en tu navegador (mediante{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-ink dark:bg-slate-800 dark:text-slate-200">
                  localStorage
                </code>
                ) preferencias básicas como tu nivel seleccionado de Cashea para
                facilitar tus cálculos en futuras visitas.
              </p>
            </section>

            <section id="cookies">
              <h2 className="text-base font-bold text-ink dark:text-white">
                2. Política de cookies y almacenamiento local
              </h2>
              <p className="mt-2">
                Este sitio web <strong>no utiliza cookies publicitarias</strong>{" "}
                ni rastreadores invasivos de terceros para vender o perfilar tu
                actividad.
              </p>
              <p className="mt-2">
                Únicamente utilizamos almacenamiento técnico local en tu propio
                navegador (
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-ink dark:bg-slate-800 dark:text-slate-200">
                  localStorage
                </code>
                ) para recordar:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Tu preferencia de tema visual (claro u oscuro).</li>
                <li>
                  Tu nivel seleccionado en el calculador referencial de Cashea.
                </li>
                <li>La confirmación de lectura de este aviso de privacidad.</li>
              </ul>
              <p className="mt-2">
                Puedes borrar estos datos en cualquier momento desde la
                configuración de tu navegador sin que afecte tu acceso a la
                tienda.
              </p>
            </section>

            <section id="seguridad">
              <h2 className="text-base font-bold text-ink dark:text-white">
                3. Seguridad del sitio y protección al comprador
              </h2>
              <p className="mt-2">
                Toda la navegación en {TIENDA.nombre} opera bajo cifrado{" "}
                <strong>HTTPS / TLS</strong> con encabezados de seguridad
                estrictos (protección contra incrustación no autorizada,
                prevención de sniffing de contenido y política de referencia
                controlada). Nunca solicitamos claves bancarias, códigos de
                verificación ni datos de tarjetas dentro de esta página web; los
                pagos se confirman únicamente con nuestros asesores oficiales en{" "}
                {TIENDA.whatsappMostrar} o en tienda física.
              </p>
            </section>

            <section id="pedidos">
              <h2 className="text-base font-bold text-ink dark:text-white">
                4. Pedidos, delivery y disponibilidad
              </h2>
              <p className="mt-2">
                La disponibilidad final de cada producto, el retiro en tienda o
                el envío por <strong>delivery</strong> se coordinan directamente
                con un asesor a través de nuestro WhatsApp oficial (
                {TIENDA.whatsappMostrar}).
              </p>
              <p className="mt-2">
                Los precios se muestran en dólares estadounidenses (USD) y su
                equivalente referencial en bolívares (Bs.) calculado a la tasa
                oficial del Banco Central de Venezuela (BCV) vigente al momento
                de la consulta.
              </p>
            </section>

            <section id="cashea">
              <h2 className="text-base font-bold text-ink dark:text-white">
                5. Compras financiadas con Cashea
              </h2>
              <p className="mt-2">
                El simulador de Cashea disponible en la tienda web es{" "}
                <strong className="text-ink dark:text-white">
                  estrictamente referencial
                </strong>
                . El porcentaje de inicial según tu nivel (del Nivel 1 al Nivel
                6), el monto máximo disponible y el plan de cuotas dependen
                exclusivamente de tu perfil y las condiciones vigentes dentro de
                la aplicación oficial de Cashea al momento de procesar el pago.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-ink dark:text-white">
                6. Descripciones de productos
              </h2>
              <p className="mt-2">
                Algunas fichas de productos incluyen resúmenes orientativos
                generados automáticamente para facilitar tu búsqueda. Antes de
                concretar tu compra, te recomendamos confirmar compatibilidad
                con nuestro equipo por WhatsApp.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-ink dark:text-white">
                7. Contacto y atención al cliente
              </h2>
              <p className="mt-2">
                Si tienes dudas sobre esta política, entregas por delivery o
                sobre algún pedido, puedes escribirnos en nuestro horario de
                atención ({TIENDA.horario}) al correo{" "}
                <a
                  href={`mailto:${TIENDA.correo}`}
                  className="font-semibold text-brand-navy underline hover:text-brand-magenta dark:text-brand-cyan"
                >
                  {TIENDA.correo}
                </a>{" "}
                o por WhatsApp.
              </p>
              <div className="mt-4">
                <a
                  href={urlWhatsApp(
                    "¡Hola! Tengo una consulta sobre la política de privacidad / condiciones de compra."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-95"
                >
                  <IconoWhatsApp size={17} />
                  Escribir por WhatsApp ({TIENDA.whatsappMostrar})
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
