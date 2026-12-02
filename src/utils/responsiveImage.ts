/**
 * Builds responsive srcSet and sizes props for optimized WebP images
 * that have a `-mobile.webp` variant (generated under /gallery, /training, /operations, etc.).
 */
export function toMobileVariant(src: string): string {
  if (!src.endsWith(".webp") || src.endsWith("-mobile.webp")) return src;
  return src.replace(/\.webp$/, "-mobile.webp");
}

const RESPONSIVE_PREFIXES = [
  "/assets/kwality/gallery/",
  "/assets/kwality/recovered/training/",
  "/assets/kwality/recovered/operations/export-map.webp",
  "/assets/kwality/company/Hierarchy_new_2024.webp",
];

export function hasResponsiveVariant(src?: string): boolean {
  if (!src) return false;
  return RESPONSIVE_PREFIXES.some((prefix) => src.startsWith(prefix));
}

export function getResponsiveSrcSet(
  src?: string,
  desktopWidth = 1440,
  mobileWidth = 720
): string | undefined {
  if (!src || !hasResponsiveVariant(src)) return undefined;
  return `${toMobileVariant(src)} ${mobileWidth}w, ${src} ${desktopWidth}w`;
}
