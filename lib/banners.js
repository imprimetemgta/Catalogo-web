// Banners promocionales de la portada.
// Puedes editar textos, colores o agregar una imagen propia en `public/banners/`
// (por ejemplo: imagen: "/banners/promo-toner.jpg") sin tocar el resto del código.

export const BANNERS_PROMO = [
  {
    id: "principal-delivery",
    badge: "Delivery disponible · Retiro en tienda",
    titulo: "Economía y calidad en impresión, con delivery hasta tu puerta",
    subtitulo:
      "Tóner, tintas, repuestos y combos listos para entrega. Arma tu pedido en segundos y coordina retiro en tienda o delivery rápido por WhatsApp.",
    cta: {
      etiqueta: "Explorar productos",
      accion: { tipo: "catalogo" },
    },
    ctaSecundario: {
      etiqueta: "Consultar delivery",
      accion: {
        tipo: "whatsapp",
        texto: "¡Hola! Quisiera consultar por delivery y disponibilidad de productos.",
      },
    },
    tema: "navy",
    imagen: null,
  },
  {
    id: "cashea-cuotas",
    badge: "Financiamiento · Cashea",
    titulo: "Llévalo hoy con inicial desde el 20% según tu nivel",
    subtitulo:
      "Elige tu nivel de Cashea (del 1 al 6) para ver al instante tu inicial estimada y 3 cuotas sin interés cada 14 días en todos nuestros productos.",
    cta: {
      etiqueta: "Elegir mi nivel Cashea",
      accion: { tipo: "cashea" },
    },
    ctaSecundario: {
      etiqueta: "Ver catálogo",
      accion: { tipo: "catalogo" },
    },
    tema: "cyan",
    imagen: null,
  },
  {
    id: "recien-llegados",
    badge: "Novedades y combos",
    titulo: "Descubre los ingresos más recientes y combos en tienda",
    subtitulo:
      "Sumamos constantemente nuevos modelos y paquetes especiales con envío por delivery o retiro inmediato.",
    cta: {
      etiqueta: "Ver recién llegados",
      accion: { tipo: "nuevos" },
    },
    ctaSecundario: {
      etiqueta: "Ver combos",
      accion: { tipo: "departamento", valor: "COMBOS" },
    },
    tema: "magenta",
    imagen: null,
  },
];
