import heroCapa from "@/assets/black-gold/hero-capa.jpg";
import interior from "@/assets/black-gold/interior.jpg";
import equipe from "@/assets/black-gold/equipe.jpg";
import ferramentas from "@/assets/black-gold/ferramentas.jpg";
import barbeiroPedro from "@/assets/black-gold/barbeiro-pedro.jpg";
import barbeiroMurilo from "@/assets/black-gold/barbeiro-murilo.jpg";
import barbeiroHugo from "@/assets/black-gold/barbeiro-hugo.jpg";
import galeriaDegrade from "@/assets/black-gold/galeria-degrade.jpg";
import galeriaPompadour from "@/assets/black-gold/galeria-pompadour.jpg";
import galeriaBarba from "@/assets/black-gold/galeria-barba.jpg";
import galeriaNavalhado from "@/assets/black-gold/galeria-navalhado.jpg";

// Black Gold Barber — barbearia FICTÍCIA. Todos os serviços, preços,
// profissionais e horários são ilustrativos e existem apenas para demonstração.

export const bgbImages = {
  heroCapa,
  interior,
  equipe,
  ferramentas,
};

export interface BgbService {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMin: number;
}

export const bgbServices: BgbService[] = [
  { id: "corte-classico", name: "Corte clássico", description: "Tesoura e máquina, acabamento na navalha e finalização com pomada.", price: 60, durationMin: 45 },
  { id: "degrade", name: "Degradê", description: "Transição precisa do zero ao topo, com contornos alinhados.", price: 70, durationMin: 50 },
  { id: "barba", name: "Barba completa", description: "Toalha quente, navalha, óleo e balm para um acabamento impecável.", price: 50, durationMin: 40 },
  { id: "corte-barba", name: "Corte + barba", description: "A experiência completa: corte, barba e finalização em uma só sessão.", price: 100, durationMin: 80 },
  { id: "navalhado", name: "Navalhado premium", description: "Corte rente com navalha e desenho de linhas personalizado.", price: 80, durationMin: 60 },
  { id: "sobrancelha", name: "Sobrancelha", description: "Alinhamento e definição na navalha, sem exageros.", price: 25, durationMin: 15 },
];

export interface BgbBarber {
  id: string;
  name: string;
  role: string;
  photo: string;
}

export const bgbBarbers: BgbBarber[] = [
  { id: "pedro", name: "Pedro Gabriel", role: "Especialista em degradê", photo: barbeiroPedro },
  { id: "murilo", name: "Murilo Marcel", role: "Cortes clássicos e navalha", photo: barbeiroMurilo },
  { id: "hugo", name: "Hugo Vargas", role: "Barba e visagismo", photo: barbeiroHugo },
];

export const bgbGallery = [
  { src: galeriaDegrade, alt: "Degradê com transição precisa, visto de perfil." },
  { src: galeriaPompadour, alt: "Pompadour clássico com brilho e volume." },
  { src: galeriaBarba, alt: "Barba sendo esculpida com navalha." },
  { src: galeriaNavalhado, alt: "Corte navalhado com linha desenhada na lateral." },
];

// Funcionamento fictício: terça a sábado, 09h às 19h, horários de 30 em 30 min.
export const bgbOpenDays = [2, 3, 4, 5, 6]; // 0 = domingo
export const bgbFirstHour = 9;
export const bgbLastHour = 19;

export function bgbTimeSlots(): string[] {
  const slots: string[] = [];
  for (let h = bgbFirstHour; h < bgbLastHour; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
}

export function bgbNextDays(count: number): Date[] {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (bgbOpenDays.includes(d.getDay())) days.push(new Date(d));
  }
  return days;
}

// Ocupação simulada e determinística: alguns horários aparecem indisponíveis.
export function bgbSlotTaken(dateISO: string, time: string, barberId: string): boolean {
  const s = `${dateISO}|${time}|${barberId}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 4 === 0;
}

export function bgbPrice(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
