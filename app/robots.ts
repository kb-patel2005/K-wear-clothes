import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/api/products",
        "/api/auth/profile",
      ],
      disallow: [
        "/api/auth/",
        "/api/cart/",
        "/api/profile/",
      ],
    },
    sitemap: "https://k-wear-clothes.vercel.app/sitemap.xml",
  };
}