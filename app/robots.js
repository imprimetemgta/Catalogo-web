import { TIENDA } from "@/lib/tienda";

export default function robots() {
  const base = TIENDA.sitioUrl.replace(/\/+$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/privacidad"],
        disallow: ["/r-7cdc0e670a66b2d0f9dc", "/escaner", "/api/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
