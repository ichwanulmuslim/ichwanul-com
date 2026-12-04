import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Semua proyek yang tidak berstatus draf, sudah diurutkan. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection("projects", ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export const projectUrl = (p: Project) => `/projects/${p.id}/`;
