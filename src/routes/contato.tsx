import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contato — RENAN DIAS" },
      { name: "description", content: "Solicite um orçamento para o seu site pelo WhatsApp ou formulário." },
      { property: "og:title", content: "Contato — RENAN DIAS" },
      { property: "og:description", content: "Solicite um orçamento para o seu site pelo WhatsApp ou formulário." },
    ],
  }),
  component: () => (
    <Layout>
      <Contact />
    </Layout>
  ),
});
