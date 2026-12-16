import { supabase, PHOTO_BUCKET } from "./supabase";

export type Orientation = "landscape" | "portrait" | "square";

/** A gallery category, read from the data (e.g. "coffee", "nature", "sport"). */
export type Category = string;

export interface Photo {
  id: string;
  category: Category;
  /** Optional human title. Empty for now, so the UI must not rely on it. */
  title: string;
  alt: string;
  /** Public URL of the thumbnail (longest side 800px) — used in the grid. */
  thumbSrc: string;
  /** Public URL of the full-size image — used only when a photo is opened. */
  src: string;
  /** Dimensions of the LARGE image. The thumb shares the same proportions. */
  width: number;
  height: number;
  orientation: Orientation;
}

/** Shape of a row in the public `photos` table. */
interface PhotoRow {
  id: number;
  slug: string;
  category: string;
  title: string | null;
  alt: string | null;
  large_path: string;
  thumb_path: string;
  width: number;
  height: number;
  sort_order: number;
  published: boolean;
}

/** Title-case a raw category key for display, e.g. "coffee" -> "Coffee". */
export function categoryLabel(category: Category): string {
  return category.replace(/\b\w/g, (c) => c.toUpperCase());
}

function orientationOf(width: number, height: number): Orientation {
  if (width > height) return "landscape";
  if (width < height) return "portrait";
  return "square";
}

function publicUrl(path: string): string {
  if (!supabase) return "";
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Fetch published gallery photos from Supabase, ordered by category, sort order
 * and id, and resolve each row to public Storage URLs. Runs on the server.
 * Pass a `category` to fetch just one. On any error (or missing config) this
 * returns an empty array so the page can show a friendly message instead of
 * crashing.
 */
export async function getPhotos(category?: Category): Promise<Photo[]> {
  if (!supabase) {
    console.error("Supabase is not configured; returning no photos.");
    return [];
  }

  let query = supabase
    .from("photos")
    .select(
      "id,slug,category,title,alt,large_path,thumb_path,width,height,sort_order,published"
    )
    .eq("published", true);

  if (category) query = query.eq("category", category);

  const { data, error } = await query
    .order("category", { ascending: true })
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    console.error("Failed to load photos from Supabase:", error.message);
    return [];
  }

  return (data as PhotoRow[]).map((row) => ({
    id: String(row.id),
    category: row.category,
    title: row.title?.trim() ?? "",
    alt: row.alt?.trim() || "",
    thumbSrc: publicUrl(row.thumb_path),
    src: publicUrl(row.large_path),
    width: row.width,
    height: row.height,
    orientation: orientationOf(row.width, row.height),
  }));
}

/** Filter options for the gallery, built from the categories actually present. */
export function categoriesFor(
  photos: Photo[]
): { key: Category; label: string }[] {
  const present = Array.from(new Set(photos.map((p) => p.category))).sort();
  return [
    { key: "all", label: "All" },
    ...present.map((key) => ({ key, label: categoryLabel(key) })),
  ];
}

/** Pick the first portrait photo (good for the about page), falling back to any. */
export function pickTall(photos: Photo[]): Photo | undefined {
  return photos.find((p) => p.orientation === "portrait") ?? photos[0];
}

/** Pick the first landscape photo (good for a full-bleed hero), falling back to any. */
export function pickWide(photos: Photo[]): Photo | undefined {
  return photos.find((p) => p.orientation === "landscape") ?? photos[0];
}
