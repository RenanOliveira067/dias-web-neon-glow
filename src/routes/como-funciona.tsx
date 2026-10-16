import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Steps, Contact } from "@/components/site/Sections";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Como funciona — Dias Web Studio" },
      { name: "description", content: "Veja as etapas para criar seu site: conversa, orçamento, desenvolvimento e publicação." },
      { property: "og:title", content: "Como funciona — Dias Web Studio" },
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
