/**
 * Navy + orange surfaces for Mission / Vision / Philosophy / Strategy cards
 * and aligned news/article imagery. Use these tokens so treatments stay uniform.
 */
export const BRAND_NAVY = "#0c1e3c" as const;
export const BRAND_ORANGE = "#fe4c1c" as const;

/** Vision grid — primary overlay (identical on all four cards). */
export const VISION_CARD_OVERLAY_CLASS =
  "bg-gradient-to-t from-[#0c1e3c]/92 via-[#0c1e3c]/76 to-[#fe4c1c]/52 transition-all duration-500 group-hover:from-[#0c1e3c]/74 group-hover:via-[#0c1e3c]/58 group-hover:to-[#fe4c1c]/40 group-focus-within:from-[#0c1e3c]/74 group-focus-within:via-[#0c1e3c]/58 group-focus-within:to-[#fe4c1c]/40";

/** Vision grid — slide-up panel behind body copy. */
export const VISION_CARD_BODY_SCRIM_CLASS =
  "bg-gradient-to-t from-[#0c1e3c]/95 via-[#0c1e3c]/75 to-transparent";

/** News & article card image — same palette, tuned for strips / thumbnails. */
export const ARTICLE_CARD_IMAGE_OVERLAY_CLASS =
  "bg-gradient-to-t from-[#0c1e3c]/88 via-[#0c1e3c]/55 to-[#fe4c1c]/42 transition-all duration-500 group-hover:from-[#0c1e3c]/76 group-hover:via-[#0c1e3c]/48 group-hover:to-[#fe4c1c]/34";

/** Accent rule under article art (matches brand bars elsewhere). */
export const ARTICLE_CARD_ACCENT_BAR_CLASS =
  "h-1 bg-gradient-to-r from-[#fe4c1c] to-[#0c1e3c]";
