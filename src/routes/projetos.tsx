import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Projects } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/projetos")({
  head: () =>
    pageHead({
      title: "Projetos selecionados — RENAN DIAS",
      description:
        "Explore projetos demonstrativos: site com agendamento, pedidos online, loja virtual, plataforma automotiva e aplicação web.",
      path: "/projetos",
    }),
  component: () => (
    <Layout>
      <Projects headingLevel="h1" />
    </Layout>
  ),
});
