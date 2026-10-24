import { createFileRoute } from "@tanstack/react-router";
import { BlackGoldBooking } from "@/components/blackgold/BlackGoldBooking";

export const Route = createFileRoute("/projetos/black-gold-barber_/agendar")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Agendamento demonstrativo — Black Gold Barber | RENAN DIAS" },
      { name: "description", content: "Demonstração de agendamento em cinco etapas da Black Gold Barber, barbearia fictícia. Nenhuma reserva real é criada." },
      { property: "og:title", content: "Agendamento demonstrativo — Black Gold Barber | RENAN DIAS" },
      { property: "og:description", content: "Demonstração de agendamento em cinco etapas. Nenhuma reserva real é criada." },
    ],
  }),
  component: BlackGoldBooking,
});
