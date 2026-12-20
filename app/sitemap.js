import { TIENDA } from "@/lib/tienda";

export default function sitemap() {
  const base = TIENDA.sitioUrl.replace(/\/+$/, "");
  const ahora = new Date();
  return [
    {
      url: base,
      lastModified: ahora,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/privacidad`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
