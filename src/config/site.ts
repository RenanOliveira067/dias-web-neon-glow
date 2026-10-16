// ============================================================
// CONFIGURAÇÕES DO SITE — edite aqui seus dados de contato.
// Deixe vazio ("") o que ainda não tiver; o site se adapta.
// ============================================================

export const site = {
  name: "Dias Web Studio",
  // WhatsApp com DDI + DDD, só números. Ex.: "5565999999999"
  whatsapp: "",
  // E-mail profissional. Ex.: "contato@diaswebstudio.com.br"
  email: "",
  // Link completo do Instagram. Ex.: "https://instagram.com/diaswebstudio"
  instagram: "",
  whatsappMessage:
    "Olá! Vim pelo site da Dias Web Studio e gostaria de solicitar um orçamento para criação de site.",
};

export function whatsappLink(message: string = site.whatsappMessage) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
