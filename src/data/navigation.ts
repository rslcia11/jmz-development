const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix root-relative paths with Astro's configured `base` (supports GitHub Pages subpaths and root domains). */
export const homeHref = `${base}/`;
export const withBase = (path: string): string =>
  path === "/" ? homeHref : `${base}${path.startsWith("/") ? path : `/${path}`}`;

export interface NavLink {
  href: string;
  label: string;
}

// Base-aware anchors keep working from future pages like /work/[slug] and subpath deploys.
export const sectionLinks: NavLink[] = [
  { href: withBase("/#services"), label: "Servicios" },
  { href: withBase("/#work"), label: "Proyectos" },
  { href: withBase("/#about"), label: "Nosotros" },
];

export const contactLink: NavLink = { href: withBase("/#contact"), label: "Hablemos" };

// Full list for the mobile menu and footer, where contact sits with the sections.
export const allLinks: NavLink[] = [...sectionLinks, contactLink];

export const contactEmail = "hello@jmzdevelopment.com";

/** WhatsApp, the main sales channel in Ecuador: opens a chat with a first line drafted. */
export const whatsapp = {
  display: "+593 96 378 7516",
  href: `https://wa.me/593963787516?text=${encodeURIComponent(
    "Hola JMZ, quiero conversar sobre un proyecto.",
  )}`,
};
