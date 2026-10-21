import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Termos de Uso — RENAN DIAS" },
      { name: "description", content: "Termos de uso do site de RENAN DIAS." },
      { property: "og:title", content: "Termos de Uso — RENAN DIAS" },
      { property: "og:description", content: "Termos de uso do site de RENAN DIAS." },
    ],
  }),
  component: () => (
    <LegalPage title="Termos de Uso">
      <p>Este site apresenta os serviços de RENAN DIAS e tem caráter informativo.</p>
      <h2>Projetos demonstrativos</h2>
      <p>Os projetos exibidos são exemplos fictícios, criados para demonstração, e não representam clientes reais.</p>
      <h2>Orçamentos</h2>
      <p>Os valores dos serviços são definidos sob consulta. Prazos, escopo e condições são estabelecidos em contrato específico para cada projeto.</p>
      <h2>Resultados</h2>
      <p>Não garantimos resultados comerciais, como aumento de vendas ou de visitas.</p>
      <h2>Propriedade intelectual</h2>
      <p>Textos, imagens e identidade visual deste site pertencem a RENAN DIAS, salvo indicação em contrário.</p>
    </LegalPage>
  ),
});
