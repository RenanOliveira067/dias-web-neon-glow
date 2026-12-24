import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/config/site";

const nav = [
  { hash: "inicio", label: "Início" },
  { hash: "projetos", label: "Projetos" },
  { hash: "servicos", label: "Serviços" },
  { hash: "sobre", label: "Sobre mim" },
  { hash: "como-funciona", label: "Como funciona" },
  { hash: "contato", label: "Contato" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-normal">
      <span className="grid h-8 w-8 place-items-center rounded-md border border-primary/40 bg-primary/10 text-primary">R</span>
      <span>RENAN <span className="text-primary">DIAS</span></span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header sticky top-0 z-50 border-b border-border backdrop-blur-lg" data-scrolled={scrolled}>
      <div className="container-site flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-5 text-sm">
            {nav.map((n) => (
              <li key={n.hash}>
                <Link to="/" hash={n.hash} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/" hash="contato" className="btn-primary hidden lg:inline-flex">Solicitar orçamento</Link>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      <nav id="mobile-navigation" aria-label="Menu móvel" className="mobile-nav lg:hidden" data-open={open} inert={!open}>
        <div className="min-h-0 overflow-hidden">
          <ul className="container-site flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <li key={n.hash}>
                <Link to="/" hash={n.hash} onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-muted-foreground hover:bg-secondary hover:text-foreground">{n.label}</Link>
              </li>
            ))}
            <li className="pt-2"><Link to="/" hash="contato" onClick={() => setOpen(false)} className="btn-primary w-full">Solicitar orçamento</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="container-site grid gap-10 py-9 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">Desenvolvimento de sites profissionais e soluções digitais personalizadas.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="mb-3 text-sm font-semibold">Navegação</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {nav.map((n) => <li key={n.hash}><Link to="/" hash={n.hash} className="hover:text-foreground">{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Contato</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></li>}
            {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">WhatsApp</a></li>}
            {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Instagram</a></li>}
            <li><Link to="/" hash="contato" className="hover:text-foreground">Formulário de contato</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p className="flex gap-4">
            <Link to="/privacidade" className="hover:text-foreground">Privacidade</Link>
            <Link to="/termos" className="hover:text-foreground">Termos de uso</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] btn-primary">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
    </>
  );
}

export type HeadingLevel = "h1" | "h2";

export function SectionHeading({ eyebrow, title, text, as: Heading = "h2" }: { eyebrow: string; title: string; text?: string; as?: HeadingLevel | undefined }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <Heading className="mt-3 font-display text-2xl font-semibold tracking-normal md:text-3xl">{title}</Heading>
      {text && <p className="mt-4 text-muted-foreground">{text}</p>}
    </div>
  );
}
