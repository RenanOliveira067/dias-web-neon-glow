import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { bgbImages, bgbServices, bgbBarbers, bgbGallery, bgbPrice } from "@/config/blackGold";
import "./blackgold.css";

function BgbLogo() {
  return (
    <>
      <svg className="bgb-logo__mark" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
        <path d="M9 11 L11.5 4 L20 9.5 L28.5 4 L31 11 Z" fill="#C9A45C" />
        <text x="20" y="43" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="32" fontWeight="700" fill="#C9A45C">B</text>
      </svg>
      <span className="bgb-logo__text">
        <span className="bgb-logo__name">BLACK<b>GOLD</b></span>
        <span className="bgb-logo__sub">BARBER</span>
      </span>
    </>
  );
}

export function BlackGoldSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bgb">
      <a className="bgb-skip" href="#bgb-conteudo">Ir para o conteúdo</a>

      <header className="bgb-header">
        <div className="bgb-container bgb-header__inner">
          <a className="bgb-logo" href="#inicio" aria-label="Black Gold Barber — início">
            <BgbLogo />
          </a>
          <button
            className="bgb-menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="bgb-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden="true"><span /><span /><span /></span>
          </button>
          <nav className={`bgb-nav${menuOpen ? " is-open" : ""}`} id="bgb-menu" aria-label="Navegação principal">
            <ul className="bgb-nav__list">
              {[
                ["#inicio", "Início"],
                ["#servicos", "Serviços"],
                ["#equipe", "Equipe"],
                ["#galeria", "Galeria"],
                ["#sobre", "Sobre"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a className="bgb-nav__link" href={href} onClick={() => setMenuOpen(false)}>{label}</a>
                </li>
              ))}
            </ul>
            <Link to="/projetos/black-gold-barber/agendar" className="bgb-btn bgb-btn--gold bgb-btn--sm">
              Agendar meu horário
            </Link>
          </nav>
          <Link to="/projetos" className="bgb-back" aria-label="Voltar ao portfólio RENAN DIAS">
            <ArrowLeft size={14} aria-hidden="true" /> Portfólio
          </Link>
        </div>
      </header>

      <main id="bgb-conteudo">
        {/* HERO */}
        <section className="bgb-hero" id="inicio" aria-labelledby="bgb-hero-title">
          <div className="bgb-container bgb-hero__inner">
            <p className="bgb-eyebrow">Barbearia fictícia · Projeto demonstrativo</p>
            <h1 className="bgb-hero__title" id="bgb-hero-title">
              Seu estilo.<em>Nossa assinatura.</em>
            </h1>
            <p className="bgb-hero__lead">
              Mais do que um corte, uma experiência feita para quem valoriza cada detalhe.
            </p>
            <div className="bgb-hero__cta">
              <Link to="/projetos/black-gold-barber/agendar" className="bgb-btn bgb-btn--gold">Agendar meu horário</Link>
              <a className="bgb-btn bgb-btn--ghost" href="#servicos">Conhecer serviços</a>
            </div>
          </div>
          <figure className="bgb-hero__media">
            <img
              src={bgbImages.heroCapa}
              width={1536}
              height={640}
              fetchPriority="high"
              alt="Barbeiro tatuado executando um degradê em um cliente, em uma barbearia de iluminação quente e ambiente escuro."
            />
          </figure>
        </section>

        {/* SERVIÇOS */}
        <section className="bgb-section" id="servicos" aria-labelledby="bgb-servicos-title">
          <div className="bgb-container">
            <div className="bgb-head bgb-head--center">
              <p className="bgb-eyebrow">Serviços</p>
              <h2 className="bgb-title" id="bgb-servicos-title">Experiência em cada detalhe</h2>
              <span className="bgb-rule" aria-hidden="true" />
              <p>Serviços pensados para valorizar seu estilo, com técnica, precisão e acabamento impecável.</p>
            </div>
            <div className="bgb-services__grid">
              {bgbServices.map((s) => (
                <article key={s.id} className="bgb-service">
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <div className="bgb-service__meta">
                    <span className="bgb-service__price">{bgbPrice(s.price)}</span>
                    <span className="bgb-service__time">{s.durationMin} min</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="bgb-services__note">Preços e durações demonstrativos.</p>
          </div>
        </section>

        {/* EQUIPE */}
        <section className="bgb-section bgb-section--alt" id="equipe" aria-labelledby="bgb-equipe-title">
          <div className="bgb-container">
            <div className="bgb-head bgb-head--center">
              <p className="bgb-eyebrow">Equipe</p>
              <h2 className="bgb-title" id="bgb-equipe-title">Mãos que assinam cada corte</h2>
              <span className="bgb-rule" aria-hidden="true" />
              <p>Três profissionais, três estilos — escolha quem cuida do seu visual.</p>
            </div>
            <div className="bgb-team__grid">
              {bgbBarbers.map((b) => (
                <article key={b.id} className="bgb-barber">
                  <img src={b.photo} width={640} height={640} loading="lazy" alt={`Retrato do barbeiro ${b.name}.`} />
                  <div className="bgb-barber__body">
                    <h3>{b.name}</h3>
                    <p>{b.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="bgb-section" id="sobre" aria-labelledby="bgb-sobre-title">
          <div className="bgb-container bgb-about">
            <div className="bgb-about__text">
              <p className="bgb-eyebrow">Sobre</p>
              <h2 className="bgb-title" id="bgb-sobre-title">Tradição no detalhe. Modernidade no estilo.</h2>
              <span className="bgb-rule" aria-hidden="true" />
              <p>
                A Black Gold Barber representa uma nova forma de cuidar do visual masculino. Um ambiente
                sofisticado, atenção aos detalhes e uma experiência que combina técnica, personalidade e estilo.
              </p>
              <Link to="/projetos/black-gold-barber/agendar" className="bgb-btn bgb-btn--ghost">Agendar meu horário</Link>
            </div>
            <div className="bgb-about__media">
              <figure className="bgb-about__fig bgb-about__fig--wide">
                <img src={bgbImages.interior} width={1224} height={618} loading="lazy"
                  alt="Interior de barbearia com cadeiras de couro preto, espelhos com moldura dourada e iluminação quente." />
              </figure>
              <figure className="bgb-about__fig">
                <img src={bgbImages.equipe} width={918} height={618} loading="lazy"
                  alt="Três barbeiros de avental preto com braços cruzados." />
                <figcaption>Equipe</figcaption>
              </figure>
              <figure className="bgb-about__fig">
                <img src={bgbImages.ferramentas} width={882} height={618} loading="lazy"
                  alt="Ferramentas de barbeiro em preto e dourado: pente, máquina, tesoura, pincel e toalha." />
                <figcaption>Ferramentas</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* GALERIA */}
        <section className="bgb-section bgb-section--alt" id="galeria" aria-labelledby="bgb-galeria-title">
          <div className="bgb-container">
            <div className="bgb-head bgb-head--center">
              <p className="bgb-eyebrow">Galeria</p>
              <h2 className="bgb-title" id="bgb-galeria-title">Encontre seu próximo estilo</h2>
              <span className="bgb-rule" aria-hidden="true" />
            </div>
            <div className="bgb-gallery">
              {bgbGallery.map((g) => (
                <figure key={g.src}>
                  <img src={g.src} width={800} height={800} loading="lazy" alt={g.alt} />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bgb-section" aria-labelledby="bgb-cta-title">
          <div className="bgb-container bgb-cta__inner">
            <h2 className="bgb-title" id="bgb-cta-title">Seu próximo visual começa aqui.</h2>
            <p>Escolha seu serviço e experimente nossa demonstração de agendamento.</p>
            <Link to="/projetos/black-gold-barber/agendar" className="bgb-btn bgb-btn--gold">Agendar meu horário</Link>
          </div>
        </section>
      </main>

      <footer className="bgb-footer">
        <div className="bgb-container">
          <div className="bgb-footer__top">
            <a className="bgb-logo" href="#inicio" aria-label="Black Gold Barber — voltar ao topo">
              <BgbLogo />
            </a>
            <nav className="bgb-footer__nav" aria-label="Rodapé">
              <a href="#inicio">Início</a>
              <a href="#servicos">Serviços</a>
              <a href="#equipe">Equipe</a>
              <a href="#galeria">Galeria</a>
              <a href="#sobre">Sobre</a>
              <Link to="/projetos/black-gold-barber/agendar">Agendar</Link>
              <Link to="/projetos">Voltar ao portfólio</Link>
            </nav>
          </div>
          <div className="bgb-footer__bottom">
            <span className="bgb-footer__badge">Projeto demonstrativo</span>
            <p>
              A Black Gold Barber, seus serviços, preços e profissionais são fictícios. O agendamento serve
              apenas para demonstração: nenhuma reserva é criada e nenhum dado é enviado ou armazenado.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
