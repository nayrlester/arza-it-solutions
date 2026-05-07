/** Header + legal nav — matches Engitech-style IA (IT Services hub + two focus pages). */
export const HEADER_SERVICE_LINKS = [
  { name: "IT Services", href: "/services" },
  { name: "Web Development", href: "/services/web-development" },
  { name: "Mobile Development", href: "/services/mobile-development" },
] as const;

/** Map SEO detail slugs to public URLs (shorter paths for web & mobile). */
export function serviceHrefFromCatalogSlug(slug: string): string {
  if (slug === "web-development-services") return "/services/web-development";
  if (slug === "mobile-app-development") return "/services/mobile-development";
  return `/services/${slug}`;
}
