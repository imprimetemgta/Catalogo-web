// Wordmark limpio de Cashea en tipografía geométrica en minúsculas sobre
// amarillo Cashea (#FFE600). Si más adelante colocas el archivo oficial del
// Kit de Marca en `public/logo-cashea.png`, puedes reemplazar este span por un <img>.

export default function IconoCashea({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center font-display text-[13px] font-extrabold lowercase leading-none tracking-[-0.04em] text-[#14161f] ${className}`}
    >
      cashea
    </span>
  );
}
