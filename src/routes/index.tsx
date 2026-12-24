import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import {
  Hero,
  Services,
  Projects,
  Features,
  Steps,
  Contact,
  About,
  FAQ,
  faqs,
} from "@/components/site/Sections";
import { homeStructuredData, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({
      title: "RENAN DIAS — Criação de sites profissionais",
      description:
        "Sites modernos, rápidos e personalizados para fortalecer a presença digital do seu negócio. Conheça os projetos e solicite seu orçamento.",
      path: "/",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(homeStructuredData(faqs)) }],
  }),
  component: () => (
    <Layout>
      <Hero />
      <Projects />
      <Services />
      <About />
      <Steps />
      <Features />
      <FAQ />
      <Contact />
    </Layout>
  ),
});
