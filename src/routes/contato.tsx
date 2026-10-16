import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Dias Web Studio" },
      { name: "description", content: "Solicite um orçamento para o seu site pelo WhatsApp ou formulário." },
      { property: "og:title", content: "Contato — Dias Web Studio" },
      { property: "og:description", content: "Solicite um orçamento para o seu site pelo WhatsApp ou formulário." },
    ],
  }),
  component: () => (
    <Layout>
      <Contact />
    </Layout>
  ),
});
