import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://impulso-crecer.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/ofertas", changeFrequency: "weekly", priority: 0.95 },
    { path: "/contabilidad", changeFrequency: "weekly", priority: 0.9 },
    { path: "/empresas-y-marcas", changeFrequency: "weekly", priority: 0.9 },
    { path: "/inmigracion", changeFrequency: "weekly", priority: 0.9 },
    { path: "/herramientas", changeFrequency: "monthly", priority: 0.85 },
    { path: "/guias", changeFrequency: "weekly", priority: 0.85 },
    { path: "/contacto", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacidad", changeFrequency: "yearly", priority: 0.4 },
    { path: "/cookies", changeFrequency: "yearly", priority: 0.3 },
  ];

  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
