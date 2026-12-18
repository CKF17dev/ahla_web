export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À Propos" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

/** La maquette n'affiche que 4 liens dans le footer (sans Blog), avec « À propos ». */
export const FOOTER_NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Coordonnées et liens externes.
 * Les URL pointent pour l'instant là où pointait la maquette (l'ancien site) :
 * à remplacer par les fiches stores et comptes sociaux officiels.
 */
export const SITE = {
  email: "contact@ahla-finance.com",
  phone: "+235 61 75 07 07",
  phoneHref: "+23561750707",
  storeUrls: {
    googlePlay: "https://ahla-finance.com/",
    appStore: "https://ahla-finance.com/",
  },
  socials: [
    { network: "facebook", label: "Facebook", href: "https://ahla-finance.com/" },
    { network: "twitter", label: "Twitter", href: "https://ahla-finance.com/" },
    { network: "instagram", label: "Instagram", href: "https://ahla-finance.com/" },
    { network: "linkedin", label: "LinkedIn", href: "https://ahla-finance.com/" },
    { network: "whatsapp", label: "WhatsApp", href: "https://ahla-finance.com/" },
  ] as const,
  author: { label: "iTEA", href: "https://itea.africa/" },
} as const;