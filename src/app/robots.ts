import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "1";

export default function robots(): MetadataRoute.Robots {
  // 오픈 전에는 전체 차단. 관리자 경로는 오픈 후에도 차단.
  return indexable
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
