// ============================================================
// CONFIGURAÇÕES DO SITE — edite aqui seus dados de contato.
// Deixe vazio ("") o que ainda não tiver; o site se adapta.
// ============================================================

export const site = {
  name: "RENAN DIAS",
  // Endereço público do site, sem barra no final. Ao usar domínio próprio, troque aqui
  // e também em public/sitemap.xml e public/robots.txt.
  url: "https://dias-web-neon-glow.lovable.app",
  // WhatsApp com DDI + DDD, só números. Ex.: "5565999999999"
  whatsapp: "5567998480402",
  // E-mail profissional. Ex.: "contato@diaswebstudio.com.br"
  email: "",
  // Link completo do Instagram. Ex.: "https://instagram.com/diaswebstudio"
  instagram: "",
  whatsappMessage:
    "Olá, Renan! Encontrei seu portfólio e gostaria de solicitar um orçamento para criação de site.",
};

// Tipos de site do formulário. "pedido" e "pergunta" personalizam a mensagem do WhatsApp.
export const projectTypes = [
  {
    label: "Site institucional",
    pedido: "um site institucional",
    pergunta: "Como funciona a criação e qual é o prazo estimado?",
  },
  {
    label: "Landing page",
    pedido: "uma landing page",
    pergunta: "Quais informações da minha oferta você precisa para começar?",
  },
  {
    label: "Site para barbearia, restaurante ou loja",
    pedido: "a criação do site do meu negócio local",
    pergunta: "Quais recursos você recomenda: agendamento, cardápio ou vitrine de produtos?",
  },
  {
    label: "Catálogo digital",
    pedido: "um catálogo digital",
    pergunta: "Como devo enviar as fotos e as informações dos produtos?",
  },
  {
    label: "Reformulação de site",
    pedido: "a reformulação do meu site",
    pergunta: "O que você precisa saber sobre o site atual para avaliar?",
  },
  {
    label: "Manutenção",
    pedido: "a manutenção do meu site",
    pergunta: "Como funciona o seu atendimento de manutenção?",
  },
  {
    label: "Outro",
    pedido: "um projeto digital",
    pergunta: "Podemos conversar sobre a melhor solução para o meu caso?",
  },
];

export type QuoteRequest = {
  nome: string;
  empresa?: string | undefined;
  tipo: string;
  descricao: string;
};

export function buildQuoteMessage({ nome, empresa, tipo, descricao }: QuoteRequest) {
  const type = projectTypes.find((item) => item.label === tipo);
  const apresentacao = empresa
    ? `Meu nome é ${nome}, da empresa ${empresa}.`
    : `Meu nome é ${nome}.`;
  return [
    `Olá, Renan! ${apresentacao}`,
    `Vim pelo seu portfólio e gostaria de um orçamento para ${type?.pedido ?? "um site"}.`,
    `*Tipo de projeto:* ${tipo}\n*Sobre o projeto:* ${descricao}`,
    type?.pergunta ?? "Podemos conversar sobre o projeto?",
  ].join("\n\n");
}

export function whatsappLink(message: string = site.whatsappMessage) {
  if (!/^[1-9]\d{7,14}$/.test(site.whatsapp)) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
