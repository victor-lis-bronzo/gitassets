import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/profile/", "/admin/", "/verify-account/", "/sign-out/"],
    },
    sitemap: "https://gitassets.victorlisbronzo.me/sitemap.xml",
  };
}
