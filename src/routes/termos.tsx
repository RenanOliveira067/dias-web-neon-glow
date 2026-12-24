import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/termos")({
  head: () =>
    pageHead({
      title: "Termos de Uso — RENAN DIAS",
      description:
        "Termos de uso do site de Renan Dias: projetos demonstrativos, orçamentos e propriedade intelectual.",
      path: "/termos",
    }),
  component: () => (
    <LegalPage title="Termos de Uso">
      <p>Este site apresenta os serviços de RENAN DIAS e tem caráter informativo.</p>
      <h2>Projetos demonstrativos</h2>
      <p>
        Os projetos exibidos são exemplos fictícios, criados para demonstração, e não representam
        clientes reais.
      </p>
      <h2>Orçamentos</h2>
      <p>
        Os valores dos serviços são definidos sob consulta. Prazos, escopo e condições são
        estabelecidos em contrato específico para cada projeto.
      </p>
      <h2>Resultados</h2>
      <p>Não garanto resultados comerciais, como aumento de vendas ou de visitas.</p>
      <h2>Propriedade intelectual</h2>
      <p>
        Textos, imagens e identidade visual deste site pertencem a RENAN DIAS, salvo indicação em
        contrário.
      </p>
    </LegalPage>
  ),
});
