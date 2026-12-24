import { site } from "@/config/site";

const shareImage = {
  url: `${site.url}/og-image.jpg`,
  width: "1200",
  height: "630",
  alt: "Renan Dias, desenvolvimento web e design: seu negócio merece um site profissional.",
};

type PageSeo = { title: string; description: string; path: string };

/** Metadados de uma página: título, descrição, endereço canônico e prévia de compartilhamento. */
export function pageHead({ title, description, path }: PageSeo) {
  const url = `${site.url}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: shareImage.url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: shareImage.width },
      { property: "og:image:height", content: shareImage.height },
      { property: "og:image:alt", content: shareImage.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareImage.url },
      { name: "twitter:image:alt", content: shareImage.alt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Dados estruturados da Home. Só inclui informações reais e os contatos já configurados. */
export function homeStructuredData(faqs: ReadonlyArray<{ q: string; a: string }>) {
  const home = `${site.url}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${home}#website`,
        url: home,
        name: "Renan Dias",
        inLanguage: "pt-BR",
        publisher: { "@id": `${home}#business` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${home}#business`,
        name: "Renan Dias",
        url: home,
        image: shareImage.url,
        description:
          "Desenvolvimento de sites profissionais e soluções digitais personalizadas para negócios.",
        founder: { "@type": "Person", name: "Renan Dias", jobTitle: "Desenvolvedor web" },
        ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
        ...(site.email ? { email: site.email } : {}),
        ...(site.instagram ? { sameAs: [site.instagram] } : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${home}#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}
