import { createFileRoute } from "@tanstack/react-router";
import { company, services } from "@/data/site";

const paths = ["/", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/industries", "/why-choose-us", "/careers", "/contact", "/privacy", "/terms"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${company.siteUrl}${p}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(body, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
