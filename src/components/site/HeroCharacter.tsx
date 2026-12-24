import { useEffect, useRef } from "react";
import character480 from "@/assets/home/personagem-3d-480.webp";
import character720 from "@/assets/home/personagem-3d-720.webp";
import character1044 from "@/assets/home/personagem-3d-1044.webp";

/**
 * Personagem 3D da Home: acompanha o mouse com rotações suaves (parallax).
 * - Apenas em dispositivos com cursor (pointer: fine); em telas de toque,
 *   uma flutuação discreta em CSS cuida do movimento.
 * - Desativado quando prefers-reduced-motion está ativo.
 */
export function HeroCharacter() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const section = img.closest("section");
    if (!section) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;

    const resetIdle = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        targetX = 0;
        targetY = 0;
      }, 2500);
    };

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      resetIdle();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    let visible = true;
    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const rotY = curX * 7; // até ~7° no eixo horizontal
      const rotX = -curY * 5; // até ~5° de inclinação vertical
      const tx = curX * 12;
      const ty = curY * 10;
      img.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
      else stop();
    }, { rootMargin: "80px" });
    const onVisibilityChange = () => { if (document.hidden) stop(); else start(); };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    observer.observe(section);
    start();

    return () => {
      stop();
      observer.disconnect();
      if (idleTimer) clearTimeout(idleTimer);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="home-intro-character home-reveal home-reveal--3" aria-hidden="true">
      <span className="home-character-aura" />
      <span className="home-character-ring home-character-ring--one" />
      <span className="home-character-ring home-character-ring--two" />
      <span className="home-character-orbit home-character-orbit--one"><i /></span>
      <span className="home-character-orbit home-character-orbit--two"><i /></span>
      <div className="home-character-float">
        <img
          ref={imgRef}
          src={character720}
          srcSet={`${character480} 480w, ${character720} 720w, ${character1044} 1044w`}
          sizes="(max-width: 767px) 205px, (max-width: 1023px) 260px, 348px"
          alt=""
          width={1254}
          height={1254}
          draggable={false}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </div>
  );
}
