import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import {
  Building2, Megaphone, Store, ShoppingBag, RefreshCw, Wrench, Smartphone,
  MessageSquare, Sparkles, Cpu, ExternalLink, MessageCircle, CheckCircle2, AlertCircle, ChevronDown,
} from "lucide-react";
import { SectionHeading } from "./Layout";
import { HeroCharacter } from "./HeroCharacter";
import DepthText from "@/components/DepthText";
import GradientASCII from "@/components/GradientASCII";
import { Button } from "@/components/ui/button";
import { projects } from "@/config/projects";
import { site, whatsappLink } from "@/config/site";

export function Hero() {
  return (
    <section className="home-intro relative overflow-hidden">
      <div className="home-intro-background" aria-hidden="true">
        <GradientASCII />
      </div>
        <h1 className="home-intro-title fade-up relative">
          <DepthText
            text="Seu negócio merece um"
            className="font-display block"
            fontSize="clamp(1.75rem, 6.4vw, 4.5rem)"
            fontWeight={800}
            faceColor="var(--foreground)"
            depthColor="var(--depth-blue)"
            faceBleed={0.12}
            layers={44}
            depth={3}
          />
          <DepthText
            text="site profissional."
            className="font-display block"
            fontSize="clamp(1.75rem, 6.4vw, 4.5rem)"
            fontWeight={800}
            faceColor="var(--primary-glow)"
            depthColor="var(--depth-blue)"
            faceBleed={0.12}
            layers={44}
            depth={3}
            style={{ marginTop: "0.14em" }}
          />
        </h1>
        <HeroCharacter />
        <p className="home-intro-description fade-up relative text-left text-base text-muted-foreground md:text-lg">
          Eu crio sites modernos, responsivos e pensados para apresentar seu negócio na internet e facilitar o contato com seus clientes.
        </p>
    </section>
  );
}

const services = [
  {
    icon: Building2,
    title: "Sites institucionais",
    text: "Uma solução para empresas que desejam fortalecer sua presença digital. O site apresenta a história da empresa, seus serviços, diferenciais, informações de contato e localização, transmitindo credibilidade e facilitando que novos clientes conheçam o negócio.",
  },
  {
    icon: Megaphone,
    title: "Landing pages",
    text: "Páginas desenvolvidas com foco em uma oferta específica: divulgar um serviço, produto, campanha ou lançamento. As informações são organizadas de forma estratégica, destacam os benefícios da oferta e utilizam chamadas para ação que orientam o visitante para o próximo passo.",
  },
  {
    icon: Store,
    title: "Sites para barbearias, restaurantes e lojas",
    text: "Soluções personalizadas para negócios locais: para barbearias, serviços, horários e formas de agendamento; para restaurantes, cardápio, pratos e informações de atendimento; para lojas, categorias de produtos e formas de contato ou compra. A estrutura é adaptada à necessidade de cada negócio.",
  },
  {
    icon: ShoppingBag,
    title: "Catálogos digitais",
    text: "Organize seus produtos em uma apresentação visual, com imagens, nomes, descrições e informações relevantes. O cliente consulta as opções com facilidade e entra em contato pelo WhatsApp para tirar dúvidas ou solicitar produtos.",
  },
  {
    icon: RefreshCw,
    title: "Reformulação de sites",
    text: "Modernização de sites existentes: melhorias no visual, organização das informações, experiência de navegação, adaptação para celulares e atualização do conteúdo — sempre respeitando os objetivos e a identidade da empresa.",
  },
  {
    icon: Wrench,
    title: "Manutenção e atualizações",
    text: "Atualização de textos e imagens, ajustes visuais, correções de problemas e melhorias contínuas, conforme as necessidades do seu negócio e o escopo contratado.",
  },
];

function ServiceCard({ icon: Icon, title, text, expanded, onToggle }: (typeof services)[number] & { expanded: boolean; onToggle: () => void }) {
  const id = useId();

  return (
    <li className="card-tech service-card min-w-0 cursor-pointer" onClick={onToggle}>
      <h3>
        <Button
          type="button"
          variant="ghost"
          aria-expanded={expanded}
          aria-controls={`${id}-description`}
          id={`${id}-trigger`}
          onClick={(event) => { event.stopPropagation(); onToggle(); }}
          className="min-h-11 h-auto w-full items-center justify-between gap-4 whitespace-normal rounded-none p-0 text-left hover:bg-transparent [&_svg]:size-5"
        >
          <span className="flex min-w-0 flex-1 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="min-w-0 font-display text-lg font-semibold">{title}</span>
          </span>
          <ChevronDown aria-hidden="true" className={`shrink-0 text-primary transition-transform duration-300 ${expanded ? "rotate-180" : "rotate-0"}`} />
        </Button>
      </h3>
      <div
        id={`${id}-description`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        aria-hidden={!expanded}
        className="service-card-description"
        data-expanded={expanded}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
    </li>
  );
}

function ServicesExplorer() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const current = services[selected] ?? services[0]!;
  const CurrentIcon = current.icon;

  return (
    <div className="services-explorer" data-testid="services-desktop">
      <div role="tablist" aria-orientation="vertical" aria-label="Soluções" className="services-explorer-list">
        {services.map(({ icon: Icon, title }, index) => (
          <button
            key={title}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              const next = (index + (event.key === "ArrowDown" ? 1 : -1) + services.length) % services.length;
              setSelected(next);
              document.getElementById(`${id}-tab-${next}`)?.focus();
            }}
            className="services-explorer-item"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="min-w-0 font-display text-base font-semibold">{title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} className="card-tech services-explorer-panel">
        <div key={selected} className="services-explorer-content">
          <span className="grid h-14 w-14 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary"><CurrentIcon className="h-6 w-6" aria-hidden="true" /></span>
          <h3 className="mt-6 font-display text-2xl font-semibold">{current.title}</h3>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{current.text}</p>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-24">
      <div className="container-site">
        <SectionHeading eyebrow="Serviços" title="Soluções para cada tipo de negócio" text="Todos os serviços com orçamento sob consulta, de acordo com as necessidades do seu projeto." />
        <ServicesExplorer />
        <ul className="services-accordion grid items-start gap-4" data-testid="services-mobile">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              expanded={open === index}
              onToggle={() => setOpen((current) => (current === index ? null : index))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Projects() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(track.children) as HTMLElement[];
      const left = track.getBoundingClientRect().left;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((item, i) => {
        const d = Math.abs(item.getBoundingClientRect().left - left);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => { track.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (!track || !item) return;
    track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="py-24">
      <div className="container-site">
        <SectionHeading eyebrow="Projetos" title="Projetos demonstrativos" text="Exemplos criados para mostrar estilos e recursos possíveis. Não são trabalhos de clientes reais." />
        <ul ref={trackRef} className="projects-track" aria-label="Projetos demonstrativos" data-testid="projects-track">
          {projects.map((p, i) => (
            <li key={p.name} className="card-tech projects-card group overflow-hidden p-0" aria-label={`Projeto ${i + 1} de ${projects.length}`}>
              <div className="relative overflow-hidden">
                <img src={p.image} alt={`Prévia do site demonstrativo ${p.name}`} width={1200} height={800} loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-xs text-primary backdrop-blur">Projeto demonstrativo</span>
              </div>
              <div className="projects-card-body p-6">
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                {p.demoUrl ? (
                  <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5">Ver projeto <ExternalLink className="h-4 w-4" /></a>
                ) : (
                  <span className="btn-ghost mt-5 cursor-not-allowed opacity-60" aria-disabled="true">Demonstração em breve</span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="projects-dots" role="group" aria-label="Escolher projeto">
          {projects.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className="projects-dot"
              data-active={active === i}
              aria-current={active === i ? "true" : undefined}
              aria-label={`Ver projeto ${i + 1}: ${p.name}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Smartphone, title: "Design adaptado", text: "Layouts pensados para celulares, tablets e computadores." },
  { icon: MessageSquare, title: "Comunicação clara", text: "Você acompanha cada etapa durante o desenvolvimento." },
  { icon: Sparkles, title: "Soluções personalizadas", text: "Cada site é planejado de acordo com o seu negócio." },
  { icon: Cpu, title: "Ferramentas modernas e IA", text: "Inteligência artificial como apoio para agilizar o desenvolvimento." },
];

export function Features() {
  return (
    <section className="border-y border-border bg-card/30 py-24">
      <div className="container-site">
        <SectionHeading eyebrow="Diferenciais" title="Por que RENAN DIAS" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-primary/30 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-4 font-display font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  "Conversamos sobre as necessidades do negócio.",
  "Definimos o escopo e enviamos o orçamento.",
  "Desenvolvemos e apresentamos o site para aprovação.",
  "Após os ajustes combinados, publicamos o projeto conforme o contrato.",
];

export function Steps() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [track, setTrack] = useState({ top: 0, height: 0 });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const list = listRef.current;
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[steps.length - 1];
      if (!section || !list || !firstNode || !lastNode) return;

      const sectionRect = section.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      const firstRect = firstNode.getBoundingClientRect();
      const lastRect = lastNode.getBoundingClientRect();
      const firstCenter = firstRect.top + firstRect.height / 2 - listRect.top;
      const lastCenter = lastRect.top + lastRect.height / 2 - listRect.top;
      setTrack({ top: firstCenter, height: Math.max(0, lastCenter - firstCenter) });

      const start = 96;
      const end = window.innerHeight * 0.32;
      const distance = Math.max(1, sectionRect.height + start - end);
      const nextProgress = Math.min(1, Math.max(0, (start - sectionRect.top) / distance));
      setProgress(nextProgress);
      setActiveStep(Math.round(nextProgress * (steps.length - 1)));
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="process-timeline py-24" data-active-step={activeStep}>
      <div className="container-site process-timeline-layout">
        <div className="process-timeline-summary">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Como funciona</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">Do primeiro contato à publicação</h2>
          <div className="process-timeline-current" aria-hidden="true">
            <span className="process-timeline-current-number">0{activeStep + 1}</span>
            <span className="process-timeline-current-label">Etapa {activeStep + 1} de {steps.length}</span>
          </div>
        </div>

        <ol ref={listRef} className="process-timeline-steps">
          <li
            className="process-timeline-track"
            style={{ top: `${track.top}px`, height: `${track.height}px` }}
            aria-hidden="true"
          >
            <span className="process-timeline-fill" style={{ transform: `scaleY(${progress})` }} />
            <span
              className="process-timeline-indicator"
              style={{ transform: `translate(-50%, ${progress * track.height}px)` }}
            />
          </li>
          {steps.map((step, index) => (
            <li
              key={step}
              className="process-timeline-step"
              data-step={index}
              data-active={activeStep === index}
              aria-current={activeStep === index ? "step" : undefined}
            >
              <span
                ref={(node) => { nodeRefs.current[index] = node; }}
                className="process-timeline-node"
                aria-hidden="true"
              />
              <div className="process-timeline-step-content">
                <span className="process-timeline-step-number">0{index + 1}</span>
                <p>{step}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome.").max(100),
  empresa: z.string().trim().max(100).optional(),
  tipo: z.string().min(1, "Escolha o tipo de site."),
  descricao: z.string().trim().min(10, "Descreva o projeto com pelo menos 10 caracteres.").max(1000),
});

const tipos = ["Site institucional", "Landing page", "Site para barbearia, restaurante ou loja", "Catálogo digital", "Reformulação de site", "Manutenção", "Outro"];

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "unconfigured">("idle");
  const wa = whatsappLink();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const msg = `Olá! Vim pelo site de RENAN DIAS.\n\nNome: ${r.data.nome}\nEmpresa: ${r.data.empresa || "-"}\nTipo de site: ${r.data.tipo}\n\nProjeto: ${r.data.descricao}`;
    const link = whatsappLink(msg);
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus("sent");
      e.currentTarget.reset();
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Orçamento de site")}&body=${encodeURIComponent(msg)}`;
      setStatus("sent");
    } else {
      setStatus("unconfigured");
    }
  }

  const field = "w-full rounded-lg border border-input bg-background/60 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40";

  return (
    <section className="relative overflow-hidden py-24">
      <div className="hero-glow opacity-60" aria-hidden="true" />
      <div className="container-site relative grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contato</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">Vamos tirar seu projeto do papel?</h2>
          <p className="mt-5 max-w-lg text-muted-foreground">Conte um pouco sobre seu negócio e o site que você deseja criar. Vamos conversar sobre a melhor solução para você.</p>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><MessageCircle className="h-4 w-4" /> Solicitar orçamento pelo WhatsApp</a>
          ) : (
            <p className="mt-8 rounded-lg border border-border bg-card/60 p-4 text-sm text-muted-foreground">O WhatsApp de atendimento ainda não foi configurado. Em breve você poderá falar conosco por lá.</p>
          )}
          {site.email && <p className="mt-6 text-sm text-muted-foreground">Ou escreva para <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
        </div>

        <form onSubmit={onSubmit} noValidate className="card-tech space-y-4" aria-label="Formulário de orçamento">
          {[
            { id: "nome", label: "Nome", ph: "Seu nome" },
            { id: "empresa", label: "Nome da empresa", ph: "Opcional" },
          ].map((f) => (
            <div key={f.id}>
              <label htmlFor={f.id} className="mb-1.5 block text-sm font-medium">{f.label}</label>
              <input id={f.id} name={f.id} placeholder={f.ph} maxLength={100} className={field} aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-err` : undefined} />
              {errors[f.id] && <p id={`${f.id}-err`} className="mt-1 text-xs text-destructive">{errors[f.id]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="tipo" className="mb-1.5 block text-sm font-medium">Tipo de site</label>
            <select id="tipo" name="tipo" defaultValue="" className={field} aria-invalid={!!errors["tipo"]}>
              <option value="" disabled>Selecione</option>
              {tipos.map((t) => <option key={t}>{t}</option>)}
            </select>
            {errors["tipo"] && <p className="mt-1 text-xs text-destructive">{errors["tipo"]}</p>}
          </div>
          <div>
            <label htmlFor="descricao" className="mb-1.5 block text-sm font-medium">Descrição do projeto</label>
            <textarea id="descricao" name="descricao" rows={4} maxLength={1000} placeholder="Conte o que você precisa" className={field} aria-invalid={!!errors["descricao"]} />
            {errors["descricao"] && <p className="mt-1 text-xs text-destructive">{errors["descricao"]}</p>}
          </div>
          <button type="submit" className="btn-primary w-full">Enviar solicitação</button>
          <div aria-live="polite">
            {status === "sent" && (
              <p className="flex gap-2 rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /> Sua mensagem foi preparada. Conclua o envio na janela que abriu{wa ? " do WhatsApp" : " do seu e-mail"}.</p>
            )}
            {status === "unconfigured" && (
              <p className="flex gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"><AlertCircle className="h-5 w-5 shrink-0 text-destructive" /> O envio ainda não está disponível: nenhum canal de contato foi configurado. Sua mensagem não foi enviada.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
