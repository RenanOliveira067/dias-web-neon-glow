import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { z } from "zod";
import {
  Building2, Megaphone, Store, ShoppingBag, RefreshCw, Wrench, Smartphone,
  MessageSquare, Gauge, Palette, Search, LifeBuoy, ArrowRight, ArrowUpRight, MessageCircle, CheckCircle2, AlertCircle, ChevronDown,
  MonitorSmartphone, Sparkles, PenTool, ChevronLeft, ChevronRight, ExternalLink,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroBg from "@/assets/home/hero-bg.webp";
import { SectionHeading, type HeadingLevel } from "./Layout";
import { HeroCharacter } from "./HeroCharacter";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { Button } from "@/components/ui/button";
import { projects } from "@/config/projects";
import { buildQuoteMessage, projectTypes, site, whatsappLink } from "@/config/site";

export function Hero() {
  return (
    <section className="home-intro relative overflow-hidden" id="inicio">
      <div className="home-intro-background" aria-hidden="true">
        <img src={heroBg} alt="" width={1672} height={941} fetchPriority="high" decoding="async" />
        <HeroAtmosphere />
      </div>
      <div className="container-site home-intro-grid">
        <div className="home-intro-copy">
          <p className="eyebrow home-reveal home-reveal--1"><span className="eyebrow-line" aria-hidden="true" />Desenvolvimento web <span className="text-accent-cyan">&amp; design</span></p>
          <h1 className="home-intro-title home-reveal home-reveal--2 font-display">
            Seu negócio merece um <span className="home-title-highlight">site profissional.</span>
          </h1>
          <p className="home-intro-description home-reveal home-reveal--3">
            Crio sites modernos, rápidos e personalizados para fortalecer sua presença digital e transformar visitantes em clientes.
          </p>
          <div className="home-intro-actions home-reveal home-reveal--4">
            <Link to="/" hash="contato" className="btn-primary">Solicitar orçamento <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to="/" hash="projetos" className="btn-outline">Conhecer meus projetos</Link>
          </div>
          <ul className="home-intro-badges home-reveal home-reveal--5" aria-label="Características">
            <li><MonitorSmartphone aria-hidden="true" /> Responsivo</li>
            <li><Sparkles aria-hidden="true" /> Moderno</li>
            <li><PenTool aria-hidden="true" /> Personalizado</li>
          </ul>
        </div>
        <HeroCharacter />
      </div>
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

function ServiceCard({ icon: Icon, title, text, expanded, onToggle, itemHeading: ItemHeading }: (typeof services)[number] & { expanded: boolean; onToggle: () => void; itemHeading: "h2" | "h3" }) {
  const id = useId();

  return (
    <li className="card-tech service-card min-w-0 cursor-pointer" onClick={onToggle}>
      <ItemHeading>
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
      </ItemHeading>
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

function ServicesExplorer({ itemHeading: ItemHeading }: { itemHeading: "h2" | "h3" }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const current = services[selected] ?? services[0];
  if (!current) return null;
  const CurrentIcon = current.icon;

  return (
    <div className="services-explorer" data-testid="services-desktop">
      <div role="tablist" aria-orientation="vertical" aria-label="Soluções" className="services-explorer-list">
        {services.map(({ icon: Icon, title }, index) => (
          <Button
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
            variant="ghost" className="services-explorer-item h-auto justify-start whitespace-normal hover:bg-transparent"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <span className="min-w-0 font-display text-base font-semibold">{title}</span>
          </Button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} className="card-tech services-explorer-panel">
        <div key={selected} className="services-explorer-content">
          <span className="grid h-14 w-14 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary"><CurrentIcon className="h-6 w-6" aria-hidden="true" /></span>
          <ItemHeading className="mt-6 font-display text-2xl font-semibold">{current.title}</ItemHeading>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{current.text}</p>
        </div>
      </div>
    </div>
  );
}

export function Services({ headingLevel }: { headingLevel?: HeadingLevel }) {
  const itemHeading = headingLevel === "h1" ? "h2" : "h3";
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section" id="servicos">
      <div className="container-site">
        <SectionHeading as={headingLevel} eyebrow="Serviços" title="Soluções digitais para seu negócio" text="Cada projeto é desenvolvido de acordo com as necessidades e os objetivos do seu negócio, com orçamento personalizado." />
        <ServicesExplorer itemHeading={itemHeading} />
        <ul className="services-accordion grid items-start gap-4" data-testid="services-mobile">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              itemHeading={itemHeading}
              expanded={open === index}
              onToggle={() => setOpen((current) => (current === index ? null : index))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Projects({ headingLevel }: { headingLevel?: HeadingLevel }) {
  const ItemHeading = headingLevel === "h1" ? "h2" : "h3";
  const trackRef = useRef<HTMLUListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const maxStart = Math.max(0, projects.length - visibleCount);

  useEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const count = window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 640px)").matches ? 2 : 1;
      setVisibleCount(count);
      const items = Array.from(track.children) as HTMLElement[];
      const left = track.getBoundingClientRect().left;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((item, i) => {
        const distance = Math.abs(item.getBoundingClientRect().left - left);
        if (distance < bestDist) { bestDist = distance; best = i; }
      });
      setActive(Math.min(best, Math.max(0, projects.length - count)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(onScroll);
    resize.observe(track);
    const reveal = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        section.dataset["projectsVisible"] = "true";
        reveal.disconnect();
      }
    }, { threshold: 0.12 });
    reveal.observe(section);
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      resize.disconnect(); reveal.disconnect();
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const item = track?.children[Math.max(0, Math.min(index, maxStart))] as HTMLElement | undefined;
    if (!track || !item) return;
    const left = track.scrollLeft + item.getBoundingClientRect().left - track.getBoundingClientRect().left;
    track.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <section ref={sectionRef} className="section projects-showcase" id="projetos">
      <div className="container-site">
        <SectionHeading as={headingLevel} eyebrow="Portfólio" title="Projetos selecionados" text="Explore demonstrações funcionais: de sites profissionais a lojas virtuais, plataformas interativas e aplicações web." />
        <div className="projects-carousel">
          <ul ref={trackRef} id="projects-carousel-track" className="projects-track" aria-label="Projetos selecionados" data-testid="projects-track" tabIndex={0}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
                event.preventDefault();
                goTo(event.key === "Home" ? 0 : event.key === "End" ? maxStart : active + (event.key === "ArrowRight" ? 1 : -1));
              }
            }}>
            {projects.map((p, i) => (
              <li key={p.name} className="card-tech projects-card group" aria-label={p.name} style={{ "--project-delay": `${i * 65}ms` } as CSSProperties}>
                <div className="projects-cover">
                  <img src={p.image} srcSet={`${p.imageSmall} 720w, ${p.image} 1200w`} sizes="(min-width: 1112px) 357px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 78vw" alt={`Notebook e smartphone exibindo as interfaces reais de ${p.name}`} width={1200} height={900} loading="lazy" decoding="async" />
                  <span className="projects-badge">Projeto demonstrativo</span>
                </div>
                <div className="projects-card-body">
                  <span className="projects-category">{p.category}</span>
                  <ItemHeading className="font-display">{p.name}</ItemHeading>
                  <p>{p.description}</p>
                  <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="projects-link" aria-label={`Explorar projeto ${p.name} (abre em nova aba)`}>
                    Explorar projeto <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <Button type="button" variant="outline" className="projects-arrow projects-arrow--prev" aria-label="Projetos anteriores" aria-controls="projects-carousel-track" disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft aria-hidden="true" /></Button>
          <Button type="button" variant="outline" className="projects-arrow projects-arrow--next" aria-label="Próximos projetos" aria-controls="projects-carousel-track" disabled={active === maxStart} onClick={() => goTo(active + 1)}><ChevronRight aria-hidden="true" /></Button>
        </div>
        <div className="projects-dots" role="group" aria-label="Escolher projeto">
          {projects.slice(0, maxStart + 1).map((p, i) => (
            <Button key={p.name} type="button" variant="ghost" className="projects-dot" data-active={active === i} aria-current={active === i ? "true" : undefined} aria-label={`Ver projeto ${i + 1}: ${p.name}`} onClick={() => goTo(i)} />
          ))}
        </div>
        <span className="sr-only" aria-live="polite">{projects[active]?.name}, posição {active + 1} de {maxStart + 1}</span>
      </div>
    </section>
  );
}

const features = [
  { icon: Smartphone, title: "Design responsivo", text: "Experiência adaptada para celulares, tablets e computadores." },
  { icon: Gauge, title: "Desempenho", text: "Desenvolvimento com foco em velocidade e eficiência." },
  { icon: Palette, title: "Design personalizado", text: "Identidade visual alinhada ao seu negócio." },
  { icon: MessageSquare, title: "Comunicação direta", text: "Acompanhamento durante o desenvolvimento." },
  { icon: Search, title: "Estrutura para SEO", text: "Preparação técnica para mecanismos de busca." },
  { icon: LifeBuoy, title: "Suporte e manutenção", text: "Atualizações conforme o serviço contratado." },
];

export function Features() {
  return (
    <section className="section" id="diferenciais">
      <div className="container-site">
        <SectionHeading eyebrow="Diferenciais" title="O que torna meu trabalho diferente?" />
        <ul className="features-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="feature-item">
              <span className="icon-tile"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="sobre">
      <div className="container-site">
        <div className="about-card">
          <div className="about-monogram" aria-hidden="true"><span>RD</span></div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Sobre mim</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">Prazer, sou Renan Dias.</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">Trabalho com desenvolvimento de sites e soluções digitais personalizadas, unindo design, tecnologia e funcionalidade para ajudar negócios a construírem uma presença digital profissional.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export const faqs = [
  { q: "Quanto custa criar um site?", a: "O valor depende do tipo de site, da quantidade de páginas e dos recursos necessários. Depois de entender o seu projeto, envio um orçamento personalizado." },
  { q: "Quanto tempo leva o desenvolvimento?", a: "O prazo varia conforme o escopo do projeto. Ele é definido junto com o orçamento, antes do início do desenvolvimento." },
  { q: "Meu site funcionará no celular?", a: "Sim. Todos os sites que desenvolvo são responsivos e se adaptam a celulares, tablets e computadores." },
  { q: "Posso solicitar alterações?", a: "Sim. Durante o desenvolvimento apresento o site para sua aprovação, e os ajustes são feitos conforme o que for combinado na proposta." },
  { q: "Você oferece manutenção?", a: "Sim. Ofereço manutenção e atualizações, como troca de textos e imagens e ajustes visuais, de acordo com o serviço contratado." },
  { q: "Como funciona a hospedagem e o domínio?", a: "Explico as opções de hospedagem e de domínio durante o planejamento e oriento você na escolha. As condições são definidas na proposta de cada projeto." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <section className="section" id="faq">
      <div className="container-site max-w-3xl">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <ul className="grid gap-3" data-testid="faq-list">
          {faqs.map((f, i) => {
            const expanded = open === i;
            return (
              <li key={f.q} className="faq-item" data-expanded={expanded}>
                <h3>
                  <Button type="button" id={`${id}-q${i}`} aria-expanded={expanded} aria-controls={`${id}-a${i}`} onClick={() => setOpen(expanded ? null : i)} variant="ghost" className="faq-trigger h-auto justify-between whitespace-normal hover:bg-transparent">
                    <span className="min-w-0">{f.q}</span>
                    <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                  </Button>
                </h3>
                <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} aria-hidden={!expanded} className="service-card-description" data-expanded={expanded}>
                  <div className="min-h-0 overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Descoberta", text: "Entendo seu negócio, objetivos e necessidades." },
  { title: "Planejamento", text: "Defino a proposta, funcionalidades e orçamento." },
  { title: "Desenvolvimento", text: "Crio o site e apresento para sua aprovação." },
  { title: "Publicação", text: "Realizo os ajustes finais e publico o projeto conforme o combinado." },
];

export function Steps({ headingLevel: Heading = "h2" }: { headingLevel?: HeadingLevel }) {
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
    <section ref={sectionRef} className="process-timeline section" id="como-funciona" data-active-step={activeStep}>
      <div className="container-site process-timeline-layout">
        <div className="process-timeline-summary">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Como funciona</p>
          <Heading className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">Da ideia à publicação</Heading>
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
              key={step.title}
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
                <span className="process-timeline-step-number">0{index + 1} — {step.title}</span>
                <p>{step.text}</p>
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
  tipo: z.string({ required_error: "Escolha o tipo de site." }).min(1, "Escolha o tipo de site."),
  descricao: z.string().trim().min(10, "Descreva o projeto com pelo menos 10 caracteres.").max(1000),
});

export function Contact({ headingLevel: Heading = "h2" }: { headingLevel?: HeadingLevel }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentLink, setSentLink] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sent" | "unconfigured">("idle");
  const wa = whatsappLink();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      setStatus("idle");
      const first = e.currentTarget.elements.namedItem(String(r.error.issues[0]?.path[0]));
      if (first instanceof HTMLElement) first.focus();
      return;
    }
    setErrors({});
    const msg = buildQuoteMessage(r.data);
    const link = whatsappLink(msg);
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setSentLink(link);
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
    <section className="section relative overflow-hidden" id="contato">
      <div className="container-site relative grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contato</p>
          <Heading className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">Vamos construir algo incrível?</Heading>
          <p className="mt-5 max-w-lg text-muted-foreground">Conte um pouco sobre seu negócio e receba uma proposta personalizada para seu projeto.</p>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><MessageCircle className="h-4 w-4" /> Solicitar orçamento pelo WhatsApp</a>
          )}
          {site.email && <p className="mt-6 text-sm text-muted-foreground">Ou escreva para <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>}
        </div>

        <form onSubmit={onSubmit} noValidate className="card-tech grid gap-4 sm:grid-cols-2" aria-label="Formulário de orçamento">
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
          <div className="sm:col-span-2">
            <label htmlFor="tipo" className="mb-1.5 block text-sm font-medium">Tipo de site</label>
            <select id="tipo" name="tipo" defaultValue="" className={field} aria-invalid={!!errors["tipo"]} aria-describedby={errors["tipo"] ? "tipo-err" : undefined}>
              <option value="" disabled>Selecione</option>
              {projectTypes.map((t) => <option key={t.label}>{t.label}</option>)}
            </select>
            {errors["tipo"] && <p id="tipo-err" className="mt-1 text-xs text-destructive">{errors["tipo"]}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="descricao" className="mb-1.5 block text-sm font-medium">Descrição do projeto</label>
            <textarea id="descricao" name="descricao" rows={4} maxLength={1000} placeholder="Conte o que você precisa" className={field} aria-invalid={!!errors["descricao"]} aria-describedby={errors["descricao"] ? "descricao-err" : undefined} />
            {errors["descricao"] && <p id="descricao-err" className="mt-1 text-xs text-destructive">{errors["descricao"]}</p>}
          </div>
          <Button type="submit" className="btn-primary h-auto w-full sm:col-span-2">Enviar solicitação</Button>
          <div aria-live="polite" className="sm:col-span-2">
            {status === "sent" && (
              <p className="flex gap-2 rounded-lg border border-primary/40 bg-primary/10 p-3 text-sm"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /> <span>Sua mensagem foi preparada. Conclua o envio na janela que abriu{wa ? " do WhatsApp" : " do seu e-mail"}.{sentLink && <> Se ela não abriu, <a className="text-primary underline underline-offset-4" href={sentLink} target="_blank" rel="noopener noreferrer">toque aqui para abrir o WhatsApp</a>.</>}</span></p>
            )}
            {status === "unconfigured" && (
              <p className="flex gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"><AlertCircle className="h-5 w-5 shrink-0 text-destructive" /> O envio ainda não está disponível no momento. Sua mensagem não foi enviada.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
