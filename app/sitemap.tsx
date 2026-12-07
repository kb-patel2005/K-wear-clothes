import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://k-wear-clothes.vercel.app/";

  const routes = [
    "",
    "/about",
    "/product",
    "/privacy-policy",
    "/signin",
    "/terms-condition",
    "/contact",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}