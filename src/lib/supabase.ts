import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_GUIDES, DEFAULT_OFFERS, type GuideItem, type OfferItem } from "./data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes("tu-proyecto")) {
    return null;
  }
  return createClient(supabaseUrl, supabaseAnonKey);
}

export async function fetchOffers(): Promise<OfferItem[]> {
  const client = getSupabaseClient();
  if (!client) return DEFAULT_OFFERS;

  try {
    const { data, error } = await client
      .from("ic_ofertas")
      .select(
        "slug, categoria, titulo, subtitulo, precio_texto, periodo, etiqueta, destacado, descripcion, incluye, nota_legal, orden"
      )
      .eq("activo", true)
      .order("orden", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_OFFERS;
    }

    return data.map((row) => ({
      slug: row.slug,
      categoria: row.categoria,
      titulo: row.titulo,
      subtitulo: row.subtitulo || "",
      precio_texto: row.precio_texto,
      periodo: row.periodo || "",
      etiqueta: row.etiqueta || "",
      destacado: Boolean(row.destacado),
      descripcion: row.descripcion,
      incluye: Array.isArray(row.incluye) ? row.incluye : [],
      nota_legal: row.nota_legal || "",
      orden: row.orden ?? 0,
    }));
  } catch {
    return DEFAULT_OFFERS;
  }
}

export async function fetchGuides(): Promise<GuideItem[]> {
  const client = getSupabaseClient();
  if (!client) return DEFAULT_GUIDES;

  try {
    const { data, error } = await client
      .from("ic_guias")
      .select("id, categoria, pregunta, respuesta")
      .eq("activo", true)
      .order("orden", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_GUIDES;
    }

    return data as GuideItem[];
  } catch {
    return DEFAULT_GUIDES;
  }
}
