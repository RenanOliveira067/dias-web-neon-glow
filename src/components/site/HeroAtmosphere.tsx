import { useEffect, useRef } from "react";

const circuitPaths = [
  "M840 110 H1050 L1170 0",
  "M1060 128 H1360 L1460 40 H1672",
  "M0 758 H180 L265 730 H402",
  "M0 855 H140 L260 732",
  "M0 890 H190 L305 835 H620",
] as const;

const circuitNodes = [
  [402, 730],
  [1116, 148],
  [142, 124],
  [1330, 628],
] as const;

type Particle = {
  x: number;
  y: number;
  size: number;
  depth: number;
  speed: number;
  phase: number;
  alpha: number;
};

/** Camadas leves de energia e partículas sobre a arte original da Home. */
export function HeroAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const section = root?.closest("section");
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !section || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const compact = window.matchMedia("(max-width: 767px)").matches;
    const navigatorWithMemory = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4 || (navigatorWithMemory.deviceMemory || 8) <= 4;
    const particleCount = compact ? 18 : lowPower ? 26 : 46;
    let reducedMotion = motionQuery.matches;
    let frame = 0;
    let visible = true;
    let width = 1;
    let height = 1;
    let elapsed = 0;
    let previousTime = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let seed = 7183;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: random(),
      y: random(),
      size: 0.45 + random() * 1.45,
      depth: 0.25 + random() * 0.75,
      speed: 0.35 + random() * 0.8,
      phase: random() * Math.PI * 2,
      alpha: 0.2 + random() * 0.55,
    }));

    root.dataset["quality"] = lowPower || compact ? "low" : "high";
    root.dataset["motion"] = reducedMotion ? "reduced" : "full";

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, lowPower || compact ? 1 : 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (reducedMotion) paint(0);
    };

    const paint = (now: number) => {
      const delta = previousTime ? Math.min(now - previousTime, 40) : 16;
      previousTime = now;
      if (!reducedMotion) elapsed += delta / 1000;
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      section.style.setProperty("--hero-px", currentX.toFixed(4));
      section.style.setProperty("--hero-py", currentY.toFixed(4));
      context.clearRect(0, 0, width, height);

      // Ondas lentas e quase transparentes: profundidade sem competir com o texto.
      context.save();
      context.globalCompositeOperation = "lighter";
      for (let wave = 0; wave < 3; wave += 1) {
        context.beginPath();
        for (let x = -24; x <= width + 24; x += 24) {
          const y = height * (0.56 + wave * 0.105)
            + Math.sin(x * 0.007 + elapsed * (0.22 + wave * 0.045) + wave * 1.8) * (12 + wave * 5)
            + currentY * (5 + wave * 3);
          if (x === -24) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = `rgba(0, ${185 + wave * 12}, 255, ${0.035 + wave * 0.012})`;
        context.lineWidth = 1;
        context.stroke();
      }

      for (const particle of particles) {
        const x = particle.x * width
          + Math.sin(elapsed * 0.28 + particle.phase) * 7
          + currentX * particle.depth * 20;
        const rawY = particle.y * height - elapsed * particle.speed * 7;
        const y = ((rawY % height) + height) % height + currentY * particle.depth * 12;
        const pulse = reducedMotion ? 0.65 : 0.48 + Math.sin(elapsed * 0.85 + particle.phase) * 0.3;
        const alpha = particle.alpha * pulse;
        context.beginPath();
        context.arc(x, y, particle.size * 3.2, 0, Math.PI * 2);
        context.fillStyle = `rgba(0, 185, 255, ${alpha * 0.1})`;
        context.fill();
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(70, 225, 255, ${alpha})`;
        context.fill();
      }
      context.restore();
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      root.dataset["running"] = "false";
    };

    const tick = (now: number) => {
      paint(now);
      if (visible && !document.hidden && !reducedMotion) frame = requestAnimationFrame(tick);
      else frame = 0;
    };

    const start = () => {
      if (frame || reducedMotion || !visible || document.hidden) return;
      previousTime = 0;
      root.dataset["running"] = "true";
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      section.style.setProperty("--hero-pointer-x", `${event.clientX - rect.left}px`);
      section.style.setProperty("--hero-pointer-y", `${event.clientY - rect.top}px`);
      section.dataset["heroPointer"] = "true";
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      section.dataset["heroPointer"] = "false";
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      root.dataset["motion"] = reducedMotion ? "reduced" : "full";
      if (reducedMotion) {
        stop();
        targetX = 0;
        targetY = 0;
        currentX = 0;
        currentY = 0;
        previousTime = 0;
        paint(0);
      } else {
        start();
      }
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      section.dataset["heroVisible"] = String(visible);
      if (visible) start();
      else stop();
    }, { rootMargin: "80px" });
    const resizeObserver = new ResizeObserver(resize);

    intersectionObserver.observe(section);
    resizeObserver.observe(root);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    if (finePointer) {
      section.addEventListener("pointermove", onPointerMove, { passive: true });
      section.addEventListener("pointerleave", onPointerLeave);
    }

    resize();
    if (reducedMotion) {
      root.dataset["running"] = "false";
      paint(0);
    } else {
      start();
    }

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-atmosphere" aria-hidden="true">
      <div className="home-intro-cursor" />
      <svg className="hero-circuits" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hero-circuit-energy" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset=".5" stopColor="var(--accent-cyan)" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {circuitPaths.map((path, index) => (
          <g key={path}>
            <path className="hero-circuit-base" d={path} pathLength={100} />
            <path
              className="hero-circuit-pulse"
              d={path}
              pathLength={100}
              style={{ animationDelay: `${index * -1.65}s`, animationDuration: `${7 + index * 0.8}s` }}
            />
          </g>
        ))}
        {circuitNodes.map(([cx, cy], index) => (
          <circle key={`${cx}-${cy}`} className="hero-circuit-node" cx={cx} cy={cy} r="3.5" style={{ animationDelay: `${index * -1.2}s` }} />
        ))}
      </svg>
      <canvas ref={canvasRef} className="hero-particle-canvas" />
    </div>
  );
}
