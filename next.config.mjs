/** @type {import('next').NextConfig} */
const nextConfig = {
  // Metadata siempre en <head>, sin streaming: Next 15 la manda al <body> en las
  // páginas dinámicas y Chrome ignora ahí el <link rel="manifest">, así que la
  // app no se podía instalar. Nuestra metadata es fija: no retrasa nada.
  htmlLimitedBots: /.*/,

  // Encabezados HTTP de seguridad estándar para producción
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};
export default nextConfig;
