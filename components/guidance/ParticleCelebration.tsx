"use client";

import { useEffect, useRef } from "react";

import type { CelebrationPreset } from "@/lib/animation/celebrationEngine";

type ParticleCelebrationProps = { effect: CelebrationPreset; milestone?: boolean; reducedMotion?: boolean };
type ParticleKind = "confetti" | "star" | "sparkle" | "glow" | "streak";
type Particle = {
  kind: ParticleKind; startX: number; startY: number; vx: number; vy: number;
  gravity: number; drag: number; rotation: number; spin: number; size: number; width: number;
  height: number; color: string; delay: number; life: number; phase: number;
  brightness: number;
};
type Burst = { x: number; y: number; delay: number; radius: number; color: string };

const COLORS = ["#eac26c", "#f4d58f", "#b88be8", "#77c9bc", "#fffdf7", "#d99b72"];

const randomFor = (index: number, offset: number): number => {
  const value = Math.sin((index + 1) * (offset + 12.7)) * 43758.5453;
  return value - Math.floor(value);
};

function drawStar(context: CanvasRenderingContext2D, size: number): void {
  context.beginPath();
  for (let point = 0; point < 10; point += 1) {
    const angle = -Math.PI / 2 + point * (Math.PI / 5);
    const radius = point % 2 === 0 ? size : size * 0.4;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) context.moveTo(x, y); else context.lineTo(x, y);
  }
  context.closePath();
  context.fill();
}

function drawSparkle(context: CanvasRenderingContext2D, size: number): void {
  context.beginPath();
  context.moveTo(0, -size);
  context.lineTo(size * 0.28, -size * 0.28);
  context.lineTo(size, 0);
  context.lineTo(size * 0.28, size * 0.28);
  context.lineTo(0, size);
  context.lineTo(-size * 0.28, size * 0.28);
  context.lineTo(-size, 0);
  context.lineTo(-size * 0.28, -size * 0.28);
  context.closePath();
  context.fill();
}

function createParticles(width: number, height: number, count: number, kind: ParticleKind, duration: number, milestone: boolean, reducedMotion: boolean, effect: CelebrationPreset): Particle[] {
  return Array.from({ length: count }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const random = (offset: number) => randomFor(index + kind.length * 11, offset);
    const edgeLaunch = effect === "falling-stars" ? false : effect === "stardust" ? index % 4 === 0 : kind === "sparkle" || kind === "streak" || index % 3 !== 0;
    const startX = edgeLaunch ? (side === 1 ? -18 : width + 18) : width * (0.08 + random(1) * 0.84);
    return {
      kind,
      startX,
      startY: effect === "falling-stars" ? -20 - random(2) * height * 0.22 : effect === "stardust" ? height * random(2) : kind === "confetti" ? height * (0.04 + random(2) * 0.56) : height * (0.18 + random(3) * 0.58),
      vx: effect === "falling-stars" ? (random(4) - 0.5) * width * 0.16 : effect === "prism-wave" ? width * (0.2 + random(4) * 0.35) : edgeLaunch ? side * width * (0.22 + random(4) * 0.5) : (random(5) - 0.5) * width * 0.42,
      vy: effect === "falling-stars" ? height * (0.28 + random(6) * 0.3) : effect === "stardust" ? -height * (0.02 + random(6) * 0.12) : kind === "confetti" ? height * (0.04 + random(6) * 0.18) : -height * (0.06 + random(7) * 0.28),
      gravity: effect === "falling-stars" ? height * (0.12 + random(8) * 0.2) : kind === "confetti" ? height * (0.2 + random(8) * 0.24) : height * (0.08 + random(9) * 0.16),
      drag: 0.985 + random(21) * 0.012,
      rotation: random(10) * Math.PI * 2,
      spin: (random(11) - 0.5) * (kind === "confetti" ? 9 : 5),
      size: kind === "star" ? (effect === "falling-stars" && index % 9 === 0 ? 15 : milestone && index % 11 === 0 ? 13 : 5 + random(12) * (effect === "falling-stars" ? 10 : 7)) : kind === "confetti" ? 4 + random(12) * 7 : 2 + random(12) * 4,
      width: kind === "confetti" ? 4 + random(13) * 8 : 1,
      height: kind === "confetti" ? 8 + random(14) * 16 : 1,
      color: effect === "falling-stars" ? ["#eac26c", "#f4d58f", "#f8e7a9", "#fff3c4"][index % 4] : COLORS[(index + kind.length) % COLORS.length],
      delay: reducedMotion ? 0 : effect === "mini-fireworks" ? (index % 3) * 180 + random(15) * 90 : kind === "confetti" ? (index % 6) * 34 + random(15) * 180 : 80 + (index % 8) * 34 + random(16) * 210,
      life: Math.max((kind === "confetti" ? 0.88 + random(17) * 0.42 : 0.64 + random(18) * 0.45) * duration, reducedMotion ? 120 : 500),
      phase: random(19) * Math.PI * 2,
      brightness: kind === "glow" ? 0.35 + random(20) * 0.55 : 0.65 + random(20) * 0.35,
    };
  });
}

export function ParticleCelebration({ effect, milestone = false, reducedMotion = false }: ParticleCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let startedAt = performance.now();
    const duration = reducedMotion ? 180 : milestone ? 1250 : effect === "prism-wave" ? 1120 : effect === "stardust" ? 1180 : 900;
    const compact = window.innerWidth < 620 || (navigator.hardwareConcurrency ?? 8) <= 4;
    const scale = compact ? 0.62 : 1;
    const confettiCount = reducedMotion ? 10 : effect === "stardust" || effect === "constellation" || effect === "vortex" ? 0 : Math.round((milestone ? 260 : 220) * scale);
    const starCount = reducedMotion ? 8 : Math.round((milestone ? 58 : effect === "falling-stars" ? 96 : 45) * scale);
    const sparkleCount = reducedMotion ? 6 : Math.round((milestone ? 90 : 70) * scale);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      startedAt = performance.now();
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const particles = effect === "falling-stars"
      ? createParticles(width, height, starCount, "star", duration, milestone, reducedMotion, effect)
      : [
          ...createParticles(width, height, effect === "stardust" ? 0 : confettiCount, "confetti", duration, milestone, reducedMotion, effect),
          ...createParticles(width, height, effect === "constellation" ? Math.round(starCount * 0.72) : starCount, "star", duration, milestone, reducedMotion, effect),
          ...createParticles(width, height, Math.round(sparkleCount * 0.55), "sparkle", duration, milestone, reducedMotion, effect),
          ...createParticles(width, height, Math.round(sparkleCount * 0.3), "glow", duration, milestone, reducedMotion, effect),
          ...createParticles(width, height, Math.round(sparkleCount * 0.15), "streak", duration, milestone, reducedMotion, effect),
        ];
    const bursts: Burst[] = effect === "solar-pulse" || effect === "mini-fireworks" || milestone
      ? [
          { x: width * 0.08, y: height * 0.34, delay: 20, radius: Math.min(width, height) * 0.24, color: "#eac26c" },
          { x: width * 0.92, y: height * 0.42, delay: milestone ? 260 : 300, radius: Math.min(width, height) * 0.21, color: "#b88be8" },
          { x: width * 0.5, y: height * 0.32, delay: milestone ? 470 : 520, radius: Math.min(width, height) * 0.14, color: "#77c9bc" },
        ]
      : effect === "vortex"
        ? [{ x: width * 0.5, y: height * 0.42, delay: 30, radius: Math.min(width, height) * 0.2, color: "#b88be8" }]
        : [];

    const render = (now: number) => {
      const elapsed = now - startedAt;
      context.clearRect(0, 0, width, height);
      let active = elapsed < duration + 220;

      for (const particle of particles) {
        const age = elapsed - particle.delay;
        if (age < 0 || age > particle.life) { if (age < 0) active = true; continue; }
        const seconds = age / 1000;
        const t = Math.min(age / particle.life, 1);
        const dragFactor = (1 - Math.pow(particle.drag, seconds * 60)) / (1 - particle.drag) / 60;
        const vortexAngle = effect === "vortex" ? seconds * (2.7 + particle.phase * 0.12) : 0;
        const baseX = particle.startX + particle.vx * dragFactor;
        const baseY = particle.startY + particle.vy * dragFactor + 0.5 * particle.gravity * seconds * seconds;
        const distance = effect === "vortex" ? Math.min(width, height) * 0.12 + seconds * width * 0.18 : 0;
        const x = effect === "vortex" ? width * 0.5 + Math.cos(vortexAngle + particle.phase) * distance : baseX;
        const y = effect === "vortex" ? height * 0.42 + Math.sin(vortexAngle + particle.phase) * distance : baseY;
        const fade = t < 0.72 ? 1 : (1 - t) / 0.28;
        const twinkle = particle.kind === "sparkle" ? 0.65 + Math.sin(elapsed / 75 + particle.phase) * 0.35 : 1;

        context.save();
        context.translate(x, y);
        context.rotate(particle.rotation + particle.spin * seconds);
        context.globalAlpha = Math.max(0, fade * particle.brightness * twinkle);
        context.fillStyle = particle.color;
        context.strokeStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = particle.kind === "confetti" ? 2 : particle.size * 2.2;
        if (particle.kind === "star") {
          drawStar(context, particle.size * (1 + Math.max(0, Math.sin(elapsed / 90 + particle.phase)) * 0.16));
        } else if (particle.kind === "sparkle") {
          drawSparkle(context, particle.size);
        } else if (particle.kind === "glow") {
          context.beginPath(); context.arc(0, 0, particle.size * 0.72, 0, Math.PI * 2); context.fill();
        } else if (particle.kind === "streak") {
          context.lineWidth = particle.size * 0.7; context.beginPath(); context.moveTo(-particle.size * 4, 0); context.lineTo(particle.size * 4, 0); context.stroke();
        } else {
          context.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
        }
        context.restore();
      }

      if (effect === "constellation" && elapsed < duration) {
        const nodes = particles.filter((particle) => particle.kind === "star").slice(0, 12);
        context.save();
        context.globalAlpha = Math.min(elapsed / 360, 1) * (1 - Math.max(0, elapsed - duration * 0.72) / (duration * 0.28));
        context.strokeStyle = "#b88be8";
        context.lineWidth = 1;
        for (let index = 0; index < nodes.length - 1; index += 1) {
          const first = nodes[index];
          const second = nodes[index + 1];
          context.beginPath();
          context.moveTo(first.startX, first.startY);
          context.lineTo(second.startX, second.startY);
          context.stroke();
        }
        context.restore();
      }

      for (const burst of bursts) {
        const age = elapsed - burst.delay;
        if (age < 0 || age > 620) continue;
        active = true;
        const progress = age / 620;
        const radius = burst.radius * Math.min(progress * 1.25, 1);
        context.save();
        context.translate(burst.x, burst.y);
        context.globalAlpha = (1 - progress) * 0.34;
        context.strokeStyle = burst.color; context.shadowColor = burst.color; context.shadowBlur = 18; context.lineWidth = 2;
        context.beginPath(); context.arc(0, 0, radius, 0, Math.PI * 2); context.stroke();
        for (let ray = 0; ray < 12; ray += 1) {
          const angle = ray * (Math.PI / 6); const inner = radius * 0.58;
          context.beginPath(); context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner); context.lineTo(Math.cos(angle) * (radius + 10), Math.sin(angle) * (radius + 10)); context.stroke();
        }
        context.restore();
      }

      if (effect !== "falling-stars" && elapsed >= 260 && elapsed <= duration + 120) {
        const progress = Math.min((elapsed - 260) / (duration + 120 - 260), 1);
        context.save(); context.globalAlpha = (1 - progress) * 0.12; context.fillStyle = "#fffdf7"; context.shadowColor = "#fffdf7"; context.shadowBlur = 28;
        context.translate(-width * 0.2 + progress * width * 1.4, height * 0.45); context.rotate(-0.16); context.fillRect(-width * 0.08, -height, width * 0.16, height * 2); context.restore();
      }

      if (active) frame = requestAnimationFrame(render); else context.clearRect(0, 0, width, height);
    };

    frame = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); context.clearRect(0, 0, width, height); };
  }, [effect, milestone, reducedMotion]);

  return <canvas ref={canvasRef} className="particle-celebration" aria-hidden="true" />;
}
