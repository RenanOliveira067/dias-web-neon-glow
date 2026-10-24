import { createFileRoute } from "@tanstack/react-router";
import { BlackGoldSite } from "@/components/blackgold/BlackGoldSite";

export const Route = createFileRoute("/projetos/black-gold-barber")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Black Gold Barber — Projeto demonstrativo | RENAN DIAS" },
      { name: "description", content: "Site demonstrativo de uma barbearia premium fictícia: serviços, preços ilustrativos, galeria, equipe e agendamento simulado." },
      { property: "og:title", content: "Black Gold Barber — Projeto demonstrativo | RENAN DIAS" },
      { property: "og:description", content: "Site demonstrativo de uma barbearia premium fictícia, com agendamento simulado em cinco etapas." },
    ],
  }),
  component: BlackGoldSite,
});
