/**
 * Configuração centralizada — Bem Disfarçado | Magic Cuts
 *
 * Edite apenas este arquivo para atualizar contatos, links, serviços,
 * horários, coordenadas confirmadas e arquivos oficiais da barbearia.
 */
window.SITE_CONFIG = {
  seo: {
    // Centralize aqui a URL definitiva de produção assim que o domínio for configurado
    // (ex.: "https://seudominio.com.br"). Enquanto permanecer vazio, nenhuma URL
    // fictícia é emitida e o site resolve automaticamente a origem ativa em HTTPS.
    siteUrl: "",
  },

  brand: {
    name: "Bem Disfarçado",
    subtitle: "Magic Cuts",
    foundedYear: 2023,
    tagline: "Estilo é identidade.",
    locationSummary: "Barbearia em Icoaraci, Belém.",
    footerSignature: "Bem Disfarçado — Desde 2023.",
    // Logo original preservada (WebP transparente sem o fundo retangular)
    logoPath: "./assets/logo.webp",
    logoAlt: "Bem Disfarçado Magic Cuts — Barbearia em Icoaraci, Belém (Est. 2023)",
  },

  whatsapp: {
    // Formato internacional com DDI e DDD (apenas números são usados no link)
    phone: "+55 91 98239-0696",
    defaultMessage: "Olá! Gostaria de agendar um horário.",
    ctaLabel: "Agendar meu horário",
  },

  social: {
    instagramHandle: "@bem_disfarcado",
    instagramUrl: "https://www.instagram.com/bem_disfarcado/",
  },

  location: {
    lines: [
      "R. Oito de Maio, 3433",
      "Campina de Icoaraci",
      "Belém — PA",
    ],
    // Opcional: preencha somente quando o CEP oficial for confirmado
    postalCode: "",
    // Opcional: preencha somente quando as coordenadas oficiais forem confirmadas
    geo: {
      latitude: null,
      longitude: null,
    },
    // Busca automática no Google Maps enquanto googleMapsUrl estiver vazio
    mapsQuery: "R. Oito de Maio, 3433, Campina de Icoaraci, Belém - PA",
    // Quando possuir o link oficial no Google Maps, cole-o abaixo
    googleMapsUrl: "",
  },

  links: {
    // Quando possuir o link oficial de avaliações no Google, cole-o abaixo.
    googleReviewsUrl: "",
    // Busca utilizada como fallback funcional quando googleReviewsUrl estiver vazio
    googleReviewsFallbackQuery:
      "Bem Disfarçado Magic Cuts Icoaraci Belém PA",
    // Mantém os 5 botões principais visíveis com ação funcional via WhatsApp/Google
    // mesmo antes de preencher preços, horários e link oficial de avaliações.
    // Altere para false se desejar ocultar botões ainda não preenchidos.
    showUnconfiguredLinks: true,
  },

  /**
   * Lista de serviços e valores.
   *
   * Formato de cada item:
   * {
   *   name: "Nome do serviço",
   *   price: "R$ 00,00",      // opcional
   *   detail: "Observação",  // opcional (ex.: duração ou descrição curta)
   * }
   */
  services: [],

  /**
   * Horários de funcionamento.
   *
   * Formato de cada item:
   * {
   *   days: "Terça a sábado",
   *   time: "09h às 20h",
   *   closed: false,                                       // opcional
   *   schemaDays: ["Tuesday", "Wednesday", ...],           // opcional para JSON-LD
   *   opens: "09:00",                                      // opcional para JSON-LD
   *   closes: "20:00",                                     // opcional para JSON-LD
   * }
   */
  hours: [],

  /**
   * Galeria opcional "Nossos cortes" (3 fotografias reais em proporção 3:4).
   * Permanece oculta até que os 3 arquivos reais sejam adicionados em assets/
   * e configurados abaixo.
   *
   * Formato de cada item em photos (3 itens):
   * {
   *   src: "./assets/corte-01.jpg",
   *   alt: "Descrição curta do corte",
   * }
   */
  gallery: {
    title: "Nossos cortes",
    moreLabel: "Ver mais no Instagram",
    photos: [],
  },
};
