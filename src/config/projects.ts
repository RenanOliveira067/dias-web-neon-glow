import barbearia from "@/assets/mockup-black-gold.png.asset.json";
import restaurante from "@/assets/mockup-sabor-da-casa.png.asset.json";
import loja from "@/assets/projeto-loja.jpg";

// Projetos demonstrativos (fictícios). Cole o endereço real da demo em "demoUrl".
export const projects = [
  {
    name: "Black Gold Barber",
    description:
      "Site profissional para barbearia, com apresentação de serviços, galeria de imagens e agendamento online.",
    image: barbearia.url,
    demoUrl: "https://renanoliveira067.github.io/black-gold-barber/",
  },
  {
    name: "Sabor da Casa",
    description:
      "Site de restaurante com cardápio demonstrativo, fotos de pratos, horário de funcionamento e botão de contato.",
    image: restaurante.url,
    demoUrl: "",
  },
  {
    name: "Urban Style",
    description:
      "Site demonstrativo de uma loja de roupas, com categorias de produtos e apresentação de coleções.",
    image: loja,
    demoUrl: "",
  },
];
