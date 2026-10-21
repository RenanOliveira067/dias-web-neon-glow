import { useEffect, useRef } from "react";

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

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const rotY = curX * 7; // até ~7° no eixo horizontal
      const rotX = -curY * 5; // até ~5° de inclinação vertical
      const tx = curX * 12;
      const ty = curY * 10;
      img.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (idleTimer) clearTimeout(idleTimer);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="home-intro-character" aria-hidden="true">
      <img
        ref={imgRef}
        src="/personagem-3d.png"
        alt=""
        width={1254}
        height={1254}
        draggable={false}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
