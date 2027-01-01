import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES, absUrl } from "@/lib/seo";

export const dynamic = "force-static";

function gitDate(paths: string[]): Date | null {
  if (paths.length === 0) return null;
  try {
    const iso = execSync(`git log -1 --format=%cI -- ${paths.join(" ")}`)
      .toString()
      .trim();
    return iso ? new Date(iso) : null;
  } catch {
    return null;
  }
}

function fallbackDate(): Date {
  try {
    return new Date(execSync("git log -1 --format=%cI").toString().trim());
  } catch {
    return new Date("2026-01-01T00:00:00Z");
  }
}

/** Source files whose last commit is a fair lastmod for this route. */
function sourcesFor(path: string): string[] {
  if (path === "/") return ["src/app/page.tsx", "src/lib/content.ts"];
  if (path === "/explainers/") return ["src/app/explainers/page.tsx", "src/lib/explainers.ts"];
  if (path.startsWith("/explainers/") && path.endsWith("/")) {
    const slug = path.slice("/explainers/".length, -1);
    return [`src/app/explainers/${slug}/page.tsx`, "src/lib/explainers.ts"];
  }
  const extra: Record<string, string[]> = {
    "/study/": ["src/app/study/page.tsx", "src/lib/curriculum.ts"],
    "/device/": ["src/app/device/page.tsx"],
    "/sources/": ["src/app/sources/page.tsx"],
    "/services/": ["src/app/services/page.tsx"],
    "/study-pack/": ["src/app/study-pack/page.tsx"],
    "/connect/": ["src/app/connect/page.tsx"],
    "/glossary/": ["src/app/glossary/page.tsx", "src/lib/glossary.ts"],
    "/faq/": ["src/app/faq/page.tsx", "src/lib/faq.ts"],
    "/updates/": ["src/app/updates/page.tsx", "src/lib/faq.ts"],
  };
  return extra[path] ?? [`src/app${path}page.tsx`];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const fallback = fallbackDate();
  return SITEMAP_ROUTES.map((r) => ({
    url: absUrl(r.path),
    lastModified: gitDate(sourcesFor(r.path)) ?? fallback,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
