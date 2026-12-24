import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Contact } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contato")({
  head: () =>
    pageHead({
      title: "Contato e orçamento — RENAN DIAS",
      description:
        "Conte sobre o seu negócio e solicite um orçamento personalizado para o seu site.",
      path: "/contato",
    }),
  component: () => (
    <Layout>
      <Contact headingLevel="h1" />
    </Layout>
  ),
});
