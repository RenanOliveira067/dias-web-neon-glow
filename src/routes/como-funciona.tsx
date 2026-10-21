import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Steps, Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Como funciona — RENAN DIAS" },
      { name: "description", content: "Veja as etapas para criar seu site: conversa, orçamento, desenvolvimento e publicação." },
      { property: "og:title", content: "Como funciona — RENAN DIAS" },
      { property: "og:description", content: "Veja as etapas para criar seu site: conversa, orçamento, desenvolvimento e publicação." },
    ],
  }),
  component: () => (
    <Layout>
      <Steps />
      <Contact />
    </Layout>
  ),
});
