import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Hero, Services, Projects, Features, Steps, Contact, About, FAQ } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "RENAN DIAS — Criação de sites profissionais" },
      { name: "description", content: "Sites modernos, rápidos e personalizados para fortalecer a presença digital do seu negócio. Solicite seu orçamento." },
      { property: "og:title", content: "RENAN DIAS — Criação de sites profissionais" },
      { property: "og:description", content: "Sites modernos e responsivos para apresentar seu negócio na internet." },
    ],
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
