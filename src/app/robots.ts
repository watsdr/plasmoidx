import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Search and AI crawlers named so a later edit cannot accidentally drop them. */
const CRAWLERS = [
  "*",
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/stats/"],
    })),
    sitemap: absUrl("/sitemap.xml"),
    host: absUrl("/"),
  };
}
