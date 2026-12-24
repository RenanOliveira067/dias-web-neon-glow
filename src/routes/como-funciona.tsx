import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Steps, Contact } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/como-funciona")({
  head: () =>
    pageHead({
      title: "Como funciona a criação do site — RENAN DIAS",
      description:
        "Veja as quatro etapas para criar seu site: descoberta, planejamento, desenvolvimento e publicação.",
      path: "/como-funciona",
    }),
  component: () => (
    <Layout>
      <Steps headingLevel="h1" />
      <Contact />
    </Layout>
  ),
});
