import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Projects } from "@/components/site/Sections";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Projetos demonstrativos — RENAN DIAS" },
      { name: "description", content: "Conheça exemplos de sites demonstrativos para barbearia, restaurante e loja de roupas." },
      { property: "og:title", content: "Projetos demonstrativos — RENAN DIAS" },
      { property: "og:description", content: "Conheça exemplos de sites demonstrativos para barbearia, restaurante e loja de roupas." },
    ],
  }),
  component: () => (
    <Layout>
      <Projects />
    </Layout>
  ),
});
