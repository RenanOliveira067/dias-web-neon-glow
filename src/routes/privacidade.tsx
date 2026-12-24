import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  head: () =>
    pageHead({
      title: "Política de Privacidade — RENAN DIAS",
      description:
        "Saiba como Renan Dias trata as informações enviadas pelo formulário de orçamento deste site.",
      path: "/privacidade",
    }),
  component: () => (
    <LegalPage title="Política de Privacidade">
      <p>
        Este site não possui cadastro, login nem banco de dados, e não armazena as informações
        digitadas no formulário.
      </p>
      <h2>Formulário de contato</h2>
      <p>
        Ao enviar o formulário, os dados (nome, empresa, tipo de site e descrição) são usados apenas
        para montar uma mensagem que você mesmo envia pelo WhatsApp ou e-mail. Uso essas informações
        somente para responder à sua solicitação de orçamento.
      </p>
      <h2>Serviços de terceiros</h2>
      <p>WhatsApp e seu aplicativo de e-mail possuem políticas de privacidade próprias.</p>
      <h2>Seus direitos</h2>
      <p>
        Conforme a LGPD, você pode pedir a exclusão das informações que me enviou a qualquer momento
        pelos meus canais de contato.
      </p>
    </LegalPage>
  ),
});
