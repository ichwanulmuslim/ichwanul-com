import type { APIRoute } from "astro";
import { getProjects, projectUrl } from "../lib/projects";
import { DOA_CATEGORIES, doaUrl } from "../data/doa";

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects();
  const paths = ["/", "/projects/", "/tahlilan/", "/tahlilan/yasin/", "/tahlilan/tasbih/", "/tahlilan/peringatan/", "/doa/", "/kitab/", ...DOA_CATEGORIES.map((c) => doaUrl(c)), ...projects.map(projectUrl)];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    paths.map((p) => `<url><loc>${new URL(p, site).href}</loc></url>`).join("") +
    `</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
