"use client";

/**
 * Tarjeta interactiva con transición natural (sin efectos neón).
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor: _spotlightColor,
  onClick,
  as = "div",
  ...rest
}) {
  const Comp = as;
  return (
    <Comp onClick={onClick} className={className} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Botón CTA con transición limpia acorde a la paleta de marca.
 */
export function ShimmerButton({
  children,
  className = "",
  disabled = false,
  type = "button",
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 transition duration-200 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/**
 * Franja continua de beneficios que se pausa al pasar el cursor.
 */
export function MarqueeStrip({ items = [] }) {
  if (items.length === 0) return null;
  const duplicados = [...items, ...items];

  return (
    <div className="relative hidden overflow-hidden border-b border-slate-200/80 bg-white/80 py-3 dark:border-slate-800 dark:bg-[#0b0f19]/90 sm:block">
      <div className="magic-marquee gap-10 px-4">
        {duplicados.map((item, i) => (
          <span
            key={i}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-ink-muted dark:text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
