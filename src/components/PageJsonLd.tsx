import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/** BreadcrumbList for a static page. Home is omitted; it already has WebSite JSON-LD. */
export default function PageJsonLd({
  crumbs,
}: {
  crumbs: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        ...breadcrumbJsonLd(crumbs),
      }}
    />
  );
}
