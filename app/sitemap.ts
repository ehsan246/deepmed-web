import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://deepmedbd.org";
  const routes = [
    "",
    "/about-us",
    "/services",
    "/testimonials",
    "/privacy-policy",
    "/refund-policy",
    "/delivery-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}