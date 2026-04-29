/**
 * Formulario embebido: las respuestas siguen yendo a tu Google Form.
 * Podés sobreescribir con VITE_FORM_EMBED_URL en .env (pestaña Insertar del Form).
 *
 * Imágenes extra: copiá archivos desde la carpeta `Diseño/` del proyecto a
 * `public/assets/` y sumá las rutas en `galleryImagePaths`.
 */

/** Embed por defecto resuelto desde el link forms.gle del viaje */
const DEFAULT_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLSdvAjmajPPdOayHQLeLTPGOEhu12Ze2Pw4GpA_BvtW1io7R_w/viewform?embedded=true";

export function getFormEmbedUrl(): string {
  const fromEnv = import.meta.env.VITE_FORM_EMBED_URL as string | undefined;
  return fromEnv?.trim() || DEFAULT_FORM_EMBED;
}

/** Altura mínima del iframe del Form (ajustá si se corta en mobile). */
export const FORM_IFRAME_MIN_HEIGHT_PX = 2100;

/**
 * IDs de YouTube separados por coma en VITE_YOUTUBE_VIDEO_IDS (ej. abc123,def456).
 * Si está vacío, la sección muestra una nota para configurarlos.
 */
export function getYoutubeVideoIds(): string[] {
  const raw = import.meta.env.VITE_YOUTUBE_VIDEO_IDS as string | undefined;
  if (!raw?.trim()) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Galería: rutas bajo `public/` */
export const galleryImagePaths: readonly string[] = [
  "/assets/banner-hillel-club-med.jpg",
  "/assets/poster-hillel-club-med.png",
];
