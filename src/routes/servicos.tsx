import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services, Features } from "@/components/site/Sections";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Serviços — RENAN DIAS" },
      { name: "description", content: "Sites institucionais, landing pages, catálogos digitais, reformulação e manutenção. Orçamento sob consulta." },
      { property: "og:title", content: "Serviços — RENAN DIAS" },
      { property: "og:description", content: "Sites institucionais, landing pages, catálogos digitais, reformulação e manutenção. Orçamento sob consulta." },
    ],
  }),
  component: () => (
    <Layout>
      <Services />
      <Features />
    </Layout>
  ),
});
