// Información central de la tienda web de Imprimete C.A.
// Usada en encabezado, footer, SEO (JSON-LD/sitemap), WhatsApp y privacidad.

export const TIENDA = {
  nombre: "Imprimete C.A.",
  rif: "J-29791669-5",
  eslogan: "¡Economía y calidad en impresión!",
  descripcionCorta:
    "Especialistas en tóner, tintas, repuestos, papelería e insumos de sublimación. Delivery disponible, Cashea y atención directa por WhatsApp.",
  sitioUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://imprimete.com.ve",
  whatsappNumero:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMERO || "584248922071",
  whatsappMostrar: "+58 424-8922071",
  correo: "Imprimeteventas@gmail.com",
  ubicacion: "Isla de Margarita, Estado Nueva Esparta, Venezuela",
  horario: "Lunes a viernes · 8:00 a.m. – 5:00 p.m.",
  instagram: "@imprimetemgta",
  instagramUrl: "https://instagram.com/imprimetemgta",
};

export function urlWhatsApp(mensaje) {
  return `https://wa.me/${TIENDA.whatsappNumero}?text=${encodeURIComponent(
    mensaje
  )}`;
}
