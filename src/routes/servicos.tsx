import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services, Features } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/servicos")({
  head: () =>
    pageHead({
      title: "Serviços de criação de sites — RENAN DIAS",
      description:
        "Sites institucionais, landing pages, catálogos digitais, reformulação e manutenção de sites. Orçamento personalizado para o seu negócio.",
      path: "/servicos",
    }),
  component: () => (
    <Layout>
      <Services headingLevel="h1" />
      <Features />
    </Layout>
  ),
});
