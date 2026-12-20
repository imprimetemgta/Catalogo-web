import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { TIENDA } from "@/lib/tienda";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const BASE_URL = TIENDA.sitioUrl.replace(/\/+$/, "");

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${TIENDA.nombre} — Tóner, Tintas, Sublimación y Papelería`,
    template: `%s | ${TIENDA.nombre}`,
  },
  description:
    "Tienda web oficial de Imprimete C.A. en Isla de Margarita. Tóner, tintas, repuestos, papelería e insumos de sublimación. Paga con Cashea, coordina delivery y cierra tu pedido por WhatsApp.",
  keywords: [
    "Imprimete",
    "tóner Margarita",
    "tintas Margarita",
    "insumos de impresión Venezuela",
    "sublimación Margarita",
    "papelería Nueva Esparta",
    "comprar con Cashea Margarita",
    "tóner HP Canon Epson",
    "delivery insumos impresión",
  ],
  authors: [{ name: TIENDA.nombre }],
  creator: TIENDA.nombre,
  publisher: TIENDA.nombre,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: BASE_URL,
    siteName: TIENDA.nombre,
    title: `${TIENDA.nombre} — ${TIENDA.eslogan}`,
    description: TIENDA.descripcionCorta,
    images: [
      {
        url: "/logo-imprimete.png",
        width: 800,
        height: 800,
        alt: `${TIENDA.nombre} — ${TIENDA.eslogan}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TIENDA.nombre} — ${TIENDA.eslogan}`,
    description: TIENDA.descripcionCorta,
    images: ["/logo-imprimete.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon-imprimete.png",
    apple: "/iconos/catalogo-apple-180.png",
  },
  appleWebApp: { capable: true, title: "Imprimete", statusBarStyle: "default" },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
  ],
};

// Script mínimo antes del primer pintado: aplica la preferencia guardada
// del usuario o, si aún no ha elegido, respeta el tema claro/oscuro del dispositivo.
const SCRIPT_TEMA = `
(function(){
  try {
    var guardado = localStorage.getItem('imprimete_tema');
    var oscuro = guardado === 'dark' || (!guardado && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', oscuro);
  } catch (e) {}
})();
`;

const SCHEMA_TIENDA = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: TIENDA.nombre,
  description: TIENDA.descripcionCorta,
  url: BASE_URL,
  logo: `${BASE_URL}/logo-imprimete.png`,
  telephone: TIENDA.whatsappMostrar,
  email: TIENDA.correo,
  sameAs: [TIENDA.instagramUrl],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Nueva Esparta",
    addressLocality: "Isla de Margarita",
    addressCountry: "VE",
  },
  openingHours: "Mo-Fr 08:00-17:00",
  paymentAccepted: "Efectivo, Transferencia, Pago Móvil, Cashea",
  priceRange: "$$",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_TIENDA) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
