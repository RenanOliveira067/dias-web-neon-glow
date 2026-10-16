import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Projects } from "@/components/site/Sections";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos demonstrativos — Dias Web Studio" },
      { name: "description", content: "Conheça exemplos de sites demonstrativos para barbearia, restaurante e loja de roupas." },
      { property: "og:title", content: "Projetos demonstrativos — Dias Web Studio" },
      { property: "og:description", content: "Conheça exemplos de sites demonstrativos para barbearia, restaurante e loja de roupas." },
    ],
  }),
  component: () => (
    <Layout>
      <Projects />
    </Layout>
  ),
});
