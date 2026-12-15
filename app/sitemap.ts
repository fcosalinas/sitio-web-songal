import type { MetadataRoute } from "next";

const BASE_URL = "https://surmetric.cl";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: "monthly", priority: 1 },
    {
      url: `${BASE_URL}/cursos/ia-para-tu-equipo`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${BASE_URL}/privacidad`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
