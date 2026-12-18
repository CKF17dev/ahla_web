export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export type Post = {
  id: number;
  title: string;
  slug: string;
  category: string | null;
  image_url: string;
  external_url: string | null;
  comments_count: number;
  published_at: string | null;
};

export type InterfaceScreen = {
  id: number;
  image_url: string;
  alt: string | null;
  sort_order: number;
};

export type SiteImage = {
  id: number;
  key: string;
  image_url: string;
  alt: string | null;
};

export type SiteImagesMap = Record<string, SiteImage>;

export type SiteStat = {
  id: number;
  value: string;
  label: string;
  sort_order: number;
};

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API error ${res.status} on ${path}`);
  return res.json() as Promise<T>;
}

export async function getPosts(limit?: number): Promise<Post[]> {
  const query = typeof limit === "number" ? `?limit=${limit}` : "";
  const json = await getJson<{ data: Post[] }>(`/api/posts${query}`);
  return json.data;
}

export async function getInterfaceScreens(): Promise<InterfaceScreen[]> {
  const json = await getJson<{ data: InterfaceScreen[] }>("/api/interface-screens");
  return json.data;
}

export async function getSiteImages(): Promise<SiteImagesMap> {
  const json = await getJson<{ data: SiteImagesMap }>("/api/site-images");
  return json.data;
}

export async function getSiteStats(): Promise<SiteStat[]> {
  const json = await getJson<{ data: SiteStat[] }>("/api/site-stats");
  return json.data;
}
