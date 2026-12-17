// Single source for the office's real data. Never add facts the lawyer has not provided.
// The OAB number is displayed only in the footer.
const whatsappMessage =
  "Olá, Dr. José Roberto. Gostaria de obter informações sobre atendimento jurídico.";
const mapsQuery = encodeURIComponent(
  "Rua Manuel de Oliveira, 269 - Vila Mogilar, Mogi das Cruzes - SP",
);

export const site = {
  // Official address used by canonical URLs, og:url, share image, structured data and the sitemap;
  // public/robots.txt repeats it. Update both on a domain change.
  url: "https://www.drjoserobertoadv.com.br",
  name: "José Roberto Rodrigues Junior",
  // Same name split in two lines for the logo lockups (header and footer).
  nameLines: ["José Roberto", "Rodrigues Junior"],
  // Name variants people search for; used only as alternateName in structured data.
  nameVariants: ["Dr. José Roberto Rodrigues Junior", "José Roberto Rodrigues Jr.", "José Roberto Junior"],
  practiceVariants: ["José Roberto Rodrigues Advocacia", "José Roberto Advogado"],
  practice: "Advocacia",
  oab: "OAB/SP 416.380",
  phoneDisplay: "+55 11 94084-4899",
  phoneE164: "+5511940844899",
  whatsappUrl: `https://wa.me/5511940844899?text=${encodeURIComponent(whatsappMessage)}`,
  instagramUrl: "https://www.instagram.com/roberto_rodrigues.adv/",
  instagramHandle: "@roberto_rodrigues.adv",
  email: "joserobertoadvogado@outlook.com",
  emailUrl: "mailto:joserobertoadvogado@outlook.com",
  addressLines: [
    "Rua Manuel de Oliveira, 269",
    "Torre 2 — Sala 417",
    "Patteo Mogilar",
    "Vila Mogilar",
    "Mogi das Cruzes — SP",
  ],
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapsEmbedUrl: `https://www.google.com/maps?q=${mapsQuery}&z=16&hl=pt-BR&output=embed`,
} as const;

export const navItems = [
  { label: "Início", to: "/" },
  { label: "Áreas de Atuação", to: "/", hash: "atuacao", areas: true },
  { label: "Sobre", to: "/", hash: "sobre" },
  { label: "Conteúdo Jurídico", to: "/conteudo-juridico" },
  { label: "Localização", to: "/", hash: "localizacao" },
  { label: "Contato", to: "/", hash: "contato" },
] as const;
