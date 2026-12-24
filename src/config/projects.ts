import blackGold from "@/assets/projects/black-gold-barber.webp";
import brasa from "@/assets/projects/brasa-dourada.webp";
import nexo from "@/assets/projects/nexo-foco.webp";
import orveli from "@/assets/projects/orveli.webp";
import vayren from "@/assets/projects/vayren.webp";

// Demonstrations, not commissioned client work. Keep the curated order.
// To add a project: save a 1200x900 WebP cover in src/assets/projects and append an entry here;
// the carousel, arrows and dots adapt automatically.
export const projects = [
  {
    name: "Black Gold Barber",
    category: "Site profissional com agendamento",
    description:
      "Site para barbearia com apresentação de serviços, galeria de cortes e experiência interativa de agendamento online.",
    image: blackGold,
    demoUrl: "https://renanoliveira067.github.io/black-gold-barber/",
  },
  {
    name: "Brasa Dourada",
    category: "Sistema de pedidos online",
    description:
      "Sistema digital para hamburgueria com cardápio interativo, seleção de produtos, favoritos e sacola de pedidos.",
    image: brasa,
    demoUrl: "https://brasa-dourada.leapingtiger64.chatgpt.site",
  },
  {
    name: "ORVÉLI",
    category: "E-commerce de moda",
    description:
      "Loja virtual com identidade visual sofisticada, catálogo de produtos, categorias, favoritos e experiência de compra responsiva.",
    image: orveli,
    demoUrl: "https://orveli-essenciais.leapingtiger64.chatgpt.site/",
  },
  {
    name: "VAYREN",
    category: "Plataforma automotiva interativa",
    description:
      "Experiência automotiva digital com catálogo de veículos, personalização de cores, garagem virtual, planejamento de test-drive e simulação de financiamento.",
    image: vayren,
    demoUrl: "https://vayren-em-movimento.leapingtiger64.chatgpt.site/",
  },
  {
    name: "Nexo Foco",
    category: "Micro SaaS de produtividade",
    description:
      "Aplicação web para gerenciamento de tarefas, planejamento e organização inteligente de prioridades pessoais e profissionais.",
    image: nexo,
    demoUrl: "https://nexo-foco.leapingtiger64.chatgpt.site/",
  },
];
