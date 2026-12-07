import { company } from "@/data/site";

export function seo(title: string, description: string, path: string) {
  const full = `${title} | Golden Crown Security Services`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${company.siteUrl}${path}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${company.siteUrl}${path}` }],
  };
}
