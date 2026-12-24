import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Projects } from "@/components/site/Sections";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Projetos selecionados — RENAN DIAS" },
      { name: "description", content: "Explore projetos demonstrativos: site com agendamento, pedidos online, loja virtual, plataforma automotiva e aplicação web." },
      { property: "og:title", content: "Projetos selecionados — RENAN DIAS" },
      { property: "og:description", content: "Explore projetos demonstrativos: site com agendamento, pedidos online, loja virtual, plataforma automotiva e aplicação web." },
    ],
  }),
  component: () => (
    <Layout>
      <Projects />
    </Layout>
  ),
});
