"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type MotionValue } from "motion/react";

type MotionTrailProps = { x: MotionValue<number>; visible: boolean; reducedMotion: boolean };
type TrailPoint = { x: number; time: number };

const MAX_POINTS = 18;
const TRAIL_LIFETIME = 420;

function smoothPath(points: TrailPoint[]): string {
  if (points.length < 2) return "";
  const oldest = points[0];
  const newest = points[points.length - 1];
  const coordinates = points.map((point, index) => {
    const progress = index / Math.max(points.length - 1, 1);
    const direction = newest.x - oldest.x;
    const wave = Math.sin(progress * Math.PI * 2) * (direction === 0 ? 8 : 14);
    return { x: 230 + point.x, y: 110 + wave };
  });
  const first = coordinates[0];
  return coordinates.slice(1).reduce((path, point, index) => {
    const previous = coordinates[index];
    const controlX = (previous.x + point.x) / 2;
    return `${path} Q ${controlX} ${previous.y}, ${point.x} ${point.y}`;
  }, `M ${first.x} ${first.y}`);
}

/** Records the live drag MotionValue and renders a bounded, fading SVG trajectory. */
export function MotionTrail({ x, visible, reducedMotion }: MotionTrailProps) {
  const pointsRef = useRef<TrailPoint[]>([]);
  const frameRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [paths, setPaths] = useState<string[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    const unsubscribe = x.on("change", (value) => {
      if (!visible) return;
      const now = performance.now();
      pointsRef.current = [...pointsRef.current, { x: value, time: now }]
        .filter(point => now - point.time <= TRAIL_LIFETIME)
        .slice(-MAX_POINTS);
      if (frameRef.current !== null) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        if (pointsRef.current.length > 1) setPaths([smoothPath(pointsRef.current)]);
      });
    });
    return () => {
      unsubscribe();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [reducedMotion, visible, x]);

  useEffect(() => {
    if (visible || reducedMotion) return;
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = setTimeout(() => {
      pointsRef.current = [];
      setPaths([]);
    }, TRAIL_LIFETIME);
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;
  return (
    <motion.svg className="card-motion-trail" viewBox="0 0 460 220" aria-hidden="true" animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: visible ? 0.12 : 0.42, ease: "easeOut" }}>
      <defs>
        <linearGradient id="trail-violet" x1="0" x2="1"><stop offset="0" stopColor="#7453a6" stopOpacity="0" /><stop offset=".5" stopColor="#b88be8" stopOpacity=".9" /><stop offset="1" stopColor="#7453a6" stopOpacity="0" /></linearGradient>
        <filter id="trail-glow" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <g fill="none" strokeLinecap="round" filter="url(#trail-glow)">
        {paths.map((path, index) => <path key={index} d={path} stroke="url(#trail-violet)" strokeWidth="4" />)}
        {paths.map((path, index) => <path key={`fine-${index}`} d={path} stroke="#77c9bc" strokeOpacity=".58" strokeWidth="1.5" transform="translate(0 8)" />)}
      </g>
    </motion.svg>
  );
}
