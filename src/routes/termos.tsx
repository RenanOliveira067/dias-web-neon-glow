import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — Dias Web Studio" },
      { name: "description", content: "Termos de uso do site da Dias Web Studio." },
      { property: "og:title", content: "Termos de Uso — Dias Web Studio" },
      { property: "og:description", content: "Termos de uso do site da Dias Web Studio." },
    ],
  }),
  component: () => (
    <LegalPage title="Termos de Uso">
      <p>Este site apresenta os serviços da Dias Web Studio e tem caráter informativo.</p>
      <h2>Projetos demonstrativos</h2>
      <p>Os projetos exibidos são exemplos fictícios, criados para demonstração, e não representam clientes reais.</p>
      <h2>Orçamentos</h2>
      <p>Os valores dos serviços são definidos sob consulta. Prazos, escopo e condições são estabelecidos em contrato específico para cada projeto.</p>
      <h2>Resultados</h2>
      <p>Não garantimos resultados comerciais, como aumento de vendas ou de visitas.</p>
      <h2>Propriedade intelectual</h2>
      <p>Textos, imagens e identidade visual deste site pertencem à Dias Web Studio, salvo indicação em contrário.</p>
    </LegalPage>
  ),
});
