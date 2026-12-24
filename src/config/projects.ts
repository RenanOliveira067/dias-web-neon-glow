import blackGold from "@/assets/projects/black-gold-barber.webp";
import blackGoldSmall from "@/assets/projects/black-gold-barber-720.webp";
import brasa from "@/assets/projects/brasa-dourada.webp";
import brasaSmall from "@/assets/projects/brasa-dourada-720.webp";
import nexo from "@/assets/projects/nexo-foco.webp";
import nexoSmall from "@/assets/projects/nexo-foco-720.webp";
import orveli from "@/assets/projects/orveli.webp";
import orveliSmall from "@/assets/projects/orveli-720.webp";
import vayren from "@/assets/projects/vayren.webp";
import vayrenSmall from "@/assets/projects/vayren-720.webp";

// Demonstrations, not commissioned client work. Keep the curated order.
// To add a project: save the cover as WebP (1200x900 and a 720x540 copy) in src/assets/projects and append an entry here;
// the carousel, arrows and dots adapt automatically.
export const projects = [
  {
    name: "Black Gold Barber",
    category: "Site profissional com agendamento",
    description:
      "Sistema de agendamento online com painel administrativo, gestão de profissionais, clientes, agenda e relatórios financeiros.",
    image: blackGold,
    imageSmall: blackGoldSmall,
    demoUrl: "https://renanoliveira067.github.io/black-gold-barber/",
  },
  {
    name: "Brasa Dourada",
    category: "Sistema de pedidos online",
    description:
      "Sistema de pedidos online com cardápio interativo, gestão de pedidos, cozinha, entregas e painel administrativo com indicadores financeiros.",
    image: brasa,
    imageSmall: brasaSmall,
    demoUrl: "https://renanoliveira067.github.io/brasa-dourada/",
  },
  {
    name: "ORVÉLI",
    category: "E-commerce de moda",
    description:
      "Loja virtual com identidade visual sofisticada, catálogo de produtos, categorias, favoritos e experiência de compra responsiva.",
    image: orveli,
    imageSmall: orveliSmall,
    demoUrl: "https://orveli-essenciais.leapingtiger64.chatgpt.site/",
  },
  {
    name: "VAYREN",
    category: "Plataforma automotiva interativa",
    description:
      "Experiência automotiva digital com catálogo de veículos, personalização de cores, garagem virtual, planejamento de test-drive e simulação de financiamento.",
    image: vayren,
    imageSmall: vayrenSmall,
    demoUrl: "https://vayren-em-movimento.leapingtiger64.chatgpt.site/",
  },
  {
    name: "Nexo Foco",
    category: "Micro SaaS de produtividade",
    description:
      "Aplicação web para gerenciamento de tarefas, planejamento e organização inteligente de prioridades pessoais e profissionais.",
    image: nexo,
    imageSmall: nexoSmall,
    demoUrl: "https://nexo-foco.leapingtiger64.chatgpt.site/",
  },
];
