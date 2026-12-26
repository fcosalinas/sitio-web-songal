import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/v2"] },
    sitemap: "https://surmetric.cl/sitemap.xml",
  };
}
