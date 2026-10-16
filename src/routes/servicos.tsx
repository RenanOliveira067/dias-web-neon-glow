import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services, Features } from "@/components/site/Sections";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços — Dias Web Studio" },
      { name: "description", content: "Sites institucionais, landing pages, catálogos digitais, reformulação e manutenção. Orçamento sob consulta." },
      { property: "og:title", content: "Serviços — Dias Web Studio" },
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
