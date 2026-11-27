import type { Locale } from "./i18n";
import { supabase } from "./supabase";

export const GUIDE_BUCKET = "guide-media";

/** Where a guide sends readers at the end. Keys match the `cta` check in supabase/guides.sql. */
export const GUIDE_CTAS = {
  "short-term-accommodation": {
    to: "/short-term-accommodation",
    label: { en: "Short-term accommodation", lt: "Trumpalaikis apgyvendinimas" },
  },
  "long-term-accommodation": {
    to: "/long-term-accommodation",
    label: { en: "Long-term accommodation", lt: "Ilgalaikis apgyvendinimas" },
  },
  "currency-exchange": {
    to: "/currency-exchange",
    label: { en: "Currency exchange", lt: "Valiutos keitimas" },
  },
  "hall-rentals": { to: "/hall-rentals", label: { en: "Hall rentals", lt: "Salių nuoma" } },
  "buying-selling": {
    to: "/buying-selling",
    label: { en: "Buying & selling", lt: "Pirkimas ir pardavimas" },
  },
  "import-export": {
    to: "/import-export",
    label: { en: "Import & export", lt: "Importas ir eksportas" },
  },
  marketplace: { to: "/marketplace", label: { en: "Marketplace", lt: "Prekyvietė" } },
  services: { to: "/services", label: { en: "Local pros", lt: "Vietos specialistai" } },
  contact: { to: "/contact", label: { en: "Contact Mallick", lt: "Susisiekti su Mallick" } },
} as const satisfies Record<string, { to: string; label: Record<Locale, string> }>;

export type GuideCta = keyof typeof GUIDE_CTAS;
export type GuideLang = Locale;

export interface Guide {
  id: string;
  lang: GuideLang;
  slug: string;
  title: string;
  summary: string;
  body: string;
  cta: GuideCta;
  cover_path: string | null;
  status: "draft" | "published";
  last_checked: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type GuideInput = Pick<
  Guide,
  "lang" | "slug" | "title" | "summary" | "body" | "cta" | "status" | "last_checked"
>;

export function guideCoverUrl(path: string): string {
  return supabase.storage.from(GUIDE_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** "Finding a flat in Vilnius!" → "finding-a-flat-in-vilnius" */
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

/** About 200 words a minute. */
export function readingMinutes(body: string): number {
  return Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));
}

export async function fetchPublishedGuides(lang: GuideLang): Promise<Guide[]> {
  const { data, error } = await supabase
    .from("guides")
    .select("*")
    .eq("lang", lang)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Guide[];
}

export async function fetchGuide(lang: GuideLang, slug: string): Promise<Guide | null> {
  const { data, error } = await supabase
    .from("guides")
    .select("*")
    .eq("lang", lang)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Guide | null;
}

// ── Staff ──────────────────────────────────────────────────────────────

export async function fetchAllGuides(): Promise<Guide[]> {
  const { data, error } = await supabase
    .from("guides")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Guide[];
}

export async function saveGuide(id: string | null, input: GuideInput): Promise<Guide> {
  const query = id
    ? supabase.from("guides").update(input).eq("id", id)
    : supabase.from("guides").insert(input);
  const { data, error } = await query.select("*").single();
  if (error) {
    if (error.code === "23505") throw new Error("Another guide already uses this web address.");
    throw new Error(error.message);
  }
  return data as Guide;
}

export async function deleteGuide(guide: Guide): Promise<void> {
  const { error } = await supabase.from("guides").delete().eq("id", guide.id);
  if (error) throw new Error(error.message);
  if (guide.cover_path) await removeCover(guide.cover_path);
}

/** Uploads a new cover, points the guide at it and removes the old one. */
export async function setGuideCover(guide: Guide, file: File): Promise<Guide> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${guide.id}/${Date.now()}.${ext}`;
  const { error: upErr } = await supabase.storage
    .from(GUIDE_BUCKET)
    .upload(path, file, { contentType: file.type });
  if (upErr) throw new Error(upErr.message);
  const { data, error } = await supabase
    .from("guides")
    .update({ cover_path: path })
    .eq("id", guide.id)
    .select("*")
    .single();
  if (error) {
    await removeCover(path);
    throw new Error(error.message);
  }
  if (guide.cover_path) await removeCover(guide.cover_path);
  return data as Guide;
}

async function removeCover(path: string): Promise<void> {
  const { error } = await supabase.storage.from(GUIDE_BUCKET).remove([path]);
  if (error) throw new Error(error.message);
}
