"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";

interface HeroScrollCanvasProps {
  /** Smoothed 0 -> 1 scroll progress across the hero scroll stage */
  progress: MotionValue<number>;
  totalFrames?: number;
}

interface AirMote {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  alpha: number;
}

const MOTES: AirMote[] = Array.from({ length: 18 }, (_, i) => ({
  x: ((i * 53) % 90) / 100 + 0.05,
  y: ((i * 29) % 48) / 100 + 0.14,
  r: 1.2 + (i % 3) * 0.9,
  speedX: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 4) * 0.015),
  speedY: 0.14 + (i % 5) * 0.04,
  alpha: 0.18 + (i % 4) * 0.08,
}));

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  isMobile: boolean
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasW / canvasH;

  let drawW = canvasW;
  let drawH = canvasH;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = canvasW;
    drawH = canvasW / imgRatio;
    // Anchor near top so the wall-mounted split AC stays framed cleanly
    offsetY = isMobile ? 0 : (canvasH - drawH) * 0.15;
  } else {
    drawH = canvasH;
    drawW = canvasH * imgRatio;
    offsetX = (canvasW - drawW) * 0.5;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Scrubs through `/frames/hero/frame-001.jpg` .. `frame-048.jpg` (or `/frames/hero-mobile/`)
 * on an HTML5 <canvas> tied directly to scroll progress, with mobile URL-bar resize protection.
 */
export function HeroScrollCanvas({
  progress,
  totalFrames = 48,
}: HeroScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const fallbackImgRef = useRef<HTMLImageElement | null>(null);
  const latestProgressRef = useRef<number>(0);
  const isMobileRef = useRef<boolean>(false);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const prefersReducedMotion = useReducedMotion();
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const renderCanvasAt = (p: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    const clamped = Math.min(1, Math.max(0, p));
    const targetIdx = Math.min(
      totalFrames - 1,
      Math.max(0, Math.round(clamped * (totalFrames - 1)))
    );

    let activeImg = framesRef.current[targetIdx] ?? null;
    if (!activeImg) {
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = framesRef.current[targetIdx - offset];
        if (prev) {
          activeImg = prev;
          break;
        }
        const next = framesRef.current[targetIdx + offset];
        if (next) {
          activeImg = next;
          break;
        }
      }
    }
    if (!activeImg) {
      activeImg = fallbackImgRef.current;
    }

    ctx.clearRect(0, 0, w, h);

    if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
      drawCoverImage(ctx, activeImg, w, h, isMobileRef.current);
    }

    if (prefersReducedMotion || clamped <= 0.02) return;

    ctx.save();
    const flowStrength = Math.sin(clamped * Math.PI * 0.88);

    // 3 delicate frost-steel laminar streamlines sweeping gently across upper room
    for (let s = 0; s < 3; s++) {
      const baseY = h * (0.22 + s * 0.06 + clamped * 0.15);
      const grad = ctx.createLinearGradient(w * 0.1, baseY, w * 0.9, baseY + 26);
      grad.addColorStop(0, "rgba(74, 124, 155, 0)");
      grad.addColorStop(
        0.5,
        `rgba(218, 238, 248, ${(0.24 * flowStrength).toFixed(3)})`
      );
      grad.addColorStop(1, "rgba(74, 124, 155, 0)");

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = Math.max(1.2, w * 0.0016);
      const waveShift = clamped * 160 + s * 45;

      for (let x = w * 0.1; x <= w * 0.9; x += 22) {
        const y =
          baseY +
          Math.sin((x + waveShift) * 0.012 + s) * (9 + s * 3.5) * flowStrength;
        if (x === w * 0.1) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Subtle sunlit frost motes drifting downward with scroll
    for (const m of MOTES) {
      const mx = ((m.x + m.speedX * clamped + 1) % 1) * w;
      const my = ((m.y + m.speedY * clamped) % 0.62) * h;
      ctx.beginPath();
      ctx.fillStyle = `rgba(246, 244, 239, ${(m.alpha * flowStrength).toFixed(
        3
      )})`;
      ctx.arc(mx, my, m.r * (w / 1280 + 0.45), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  useEffect(() => {
    const updateCanvasSize = (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Ignore minor mobile URL-bar height shifts (< 140px when width unchanged)
      if (
        !force &&
        vw < 768 &&
        vw === lastSizeRef.current.w &&
        Math.abs(vh - lastSizeRef.current.h) < 140
      ) {
        return;
      }

      lastSizeRef.current = { w: vw, h: vh };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      renderCanvasAt(latestProgressRef.current);
    };

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    isMobileRef.current = mobileQuery.matches;
    const folder = isMobileRef.current ? "/frames/hero-mobile" : "/frames/hero";
    const fallbackSrc = isMobileRef.current
      ? "/images/hero-mobile.jpg"
      : "/images/hero-desktop.jpg";

    framesRef.current = new Array(totalFrames).fill(null);

    const poster = new Image();
    poster.src = fallbackSrc;
    poster.onload = () => {
      fallbackImgRef.current = poster;
      setFirstFrameReady(true);
      updateCanvasSize(true);
    };

    const loadFrame = (index: number) => {
      const img = new Image();
      const num = String(index + 1).padStart(3, "0");
      img.src = `${folder}/frame-${num}.jpg`;
      img.onload = () => {
        framesRef.current[index] = img;
        if (index === 0) {
          setFirstFrameReady(true);
        }
        renderCanvasAt(latestProgressRef.current);
      };
    };

    loadFrame(0);

    let cancelled = false;
    const preloadRemaining = () => {
      if (cancelled) return;
      const order: number[] = [];
      for (let i = 4; i < totalFrames; i += 4) order.push(i);
      for (let i = 1; i < totalFrames; i++) {
        if (i % 4 !== 0) order.push(i);
      }

      let cursor = 0;
      const loadBatch = () => {
        if (cancelled) return;
        const batchEnd = Math.min(order.length, cursor + 6);
        for (; cursor < batchEnd; cursor++) {
          loadFrame(order[cursor]);
        }
        if (cursor < order.length) {
          setTimeout(loadBatch, 35);
        }
      };
      loadBatch();
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(preloadRemaining);
    } else {
      setTimeout(preloadRemaining, 120);
    }

    updateCanvasSize(true);
    const onResize = () => updateCanvasSize(false);
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames, prefersReducedMotion]);

  useMotionValueEvent(progress, "change", (latest) => {
    latestProgressRef.current = latest;
    requestAnimationFrame(() => renderCanvasAt(latest));
  });

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#ECE8DF]">
      <picture
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          firstFrameReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <source media="(max-width: 767px)" srcSet="/images/hero-mobile.jpg" />
        <img
          src="/images/hero-desktop.jpg"
          alt="Minimalist limestone interior with sleek wall-mounted split air conditioner"
          className="h-full w-full object-cover object-top"
        />
      </picture>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
    </div>
  );
}
