"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  Play,
  Pause,
  RotateCcw,
  PhoneIncoming,
  Sparkles,
  ShieldAlert,
  Volume2,
  VolumeX,
} from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface TailgateMissedCallProps {
  label?: string;
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  ariaLabel?: string;
  className?: string;
}

export default function TailgateMissedCall({
  label = "REALITY RECAP // 9:16 35MM CINEMATIC SCENE",
  title = "The $5,000 Missed Call on the Tailgate",
  subtitle = "Golden hour on the job site. Sawdust, a tape measure, cold coffee. The phone rings from a homeowner looking to hire — nobody picks up. DigiMade AI turns missed calls into signed contracts 24/7.",
  primaryButtonText = "Deploy DigiMade AI ($29.99 setup)",
  primaryButtonHref = "#pricing",
  secondaryButtonText = "Call +1 331-314-6742",
  secondaryButtonHref = "tel:+13313146742",
  ariaLabel,
  className,
}: TailgateMissedCallProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0); // 0 to 15 seconds
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showGrain, setShowGrain] = useState<boolean>(true);
  const prefersReducedMotion = useReducedMotion();
  const kit = useKitMotion();

  const totalDuration = 15; // 15 seconds continuous push in

  // Persistent dust motes initialized once
  const dustMotesRef = useRef<
    Array<{
      initX: number;
      initY: number;
      size: number;
      driftX: number;
      driftY: number;
      opacity: number;
      phase: number;
    }>
  >(
    Array.from({ length: 65 }, (_, i) => {
      const r1 = Math.sin(i * 12.9898 + 1) * 43758.5453;
      const r2 = Math.sin(i * 78.233 + 2) * 43758.5453;
      const r3 = Math.sin(i * 45.164 + 3) * 43758.5453;
      const x = r1 - Math.floor(r1);
      const y = r2 - Math.floor(r2);
      const z = r3 - Math.floor(r3);
      return {
        initX: x,
        initY: y,
        size: z * 2.5 + 0.8,
        driftX: Math.sin(i) * 0.02,
        driftY: -(0.015 + z * 0.025),
        opacity: z * 0.7 + 0.3,
        phase: i * 0.5,
      };
    })
  );

  // Handle 15 second continuous playback loop
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= totalDuration) {
          return 0; // restart
        }
        return Math.min(totalDuration, prev + 0.05);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, prefersReducedMotion]);

  // Render Photoreal 3D / WebGL Canvas scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const progress = currentTime / totalDuration; // 0 to 1 over 15s

      // Camera push-in scale factor (12 inches push in across 15 seconds)
      const pushInZoom = 1.0 + progress * 0.32;

      ctx.save();
      ctx.clearRect(0, 0, width, height);

      // Apply continuous push in transformation around center
      ctx.translate(width / 2, height / 2);
      ctx.scale(pushInZoom, pushInZoom);
      ctx.translate(-width / 2, -height / 2);

      // 1. Background: Dark Work Truck Bed & Tailgate at Golden Hour
      const gradBg = ctx.createLinearGradient(0, 0, width, height);
      gradBg.addColorStop(0, "#120e0a");
      gradBg.addColorStop(0.35, "#24180d");
      gradBg.addColorStop(0.7, "#140f0b");
      gradBg.addColorStop(1, "#07080a");
      ctx.fillStyle = gradBg;
      ctx.fillRect(0, 0, width, height);

      // 2. Ribbed Metal Tailgate Texture
      const ribCount = 14;
      const ribHeight = height / ribCount;
      for (let i = 0; i < ribCount; i++) {
        const y = i * ribHeight;
        const ribGrad = ctx.createLinearGradient(0, y, 0, y + ribHeight);
        ribGrad.addColorStop(0, "rgba(45, 34, 25, 0.9)");
        ribGrad.addColorStop(0.2, "rgba(85, 60, 40, 0.95)");
        ribGrad.addColorStop(0.5, "rgba(30, 22, 16, 0.95)");
        ribGrad.addColorStop(1, "rgba(15, 11, 8, 0.9)");

        ctx.fillStyle = ribGrad;
        ctx.fillRect(0, y, width, ribHeight - 2);

        // Highlight groove
        ctx.fillStyle = "rgba(255, 180, 100, 0.12)";
        ctx.fillRect(0, y, width, 1.5);
      }

      // 3. Low Warm Sun Golden Hour Lighting (Camera Left)
      const sunGrad = ctx.createRadialGradient(
        -width * 0.2,
        height * 0.3,
        20,
        width * 0.4,
        height * 0.5,
        width * 1.2
      );
      sunGrad.addColorStop(0, "rgba(255, 165, 75, 0.45)");
      sunGrad.addColorStop(0.4, "rgba(220, 110, 30, 0.22)");
      sunGrad.addColorStop(0.8, "rgba(120, 45, 10, 0.08)");
      sunGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      // 4. Breathing Tarp Edge at Top Left
      const tarpBreathing = Math.sin(currentTime * 1.5) * 6;
      ctx.save();
      ctx.fillStyle = "rgba(20, 35, 45, 0.92)";
      ctx.beginPath();
      ctx.moveTo(-20, -10);
      ctx.lineTo(width * 0.55, -10);
      ctx.bezierCurveTo(
        width * 0.4,
        60 + tarpBreathing,
        width * 0.2,
        90 + tarpBreathing,
        -20,
        130 + tarpBreathing
      );
      ctx.closePath();
      ctx.fill();
      // Tarp highlight & shadow edge
      ctx.strokeStyle = "rgba(90, 130, 140, 0.4)";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // 5. Cold Coffee Cup (Top Right)
      const cupX = width * 0.78;
      const cupY = height * 0.22;
      // Long shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      ctx.beginPath();
      ctx.ellipse(cupX + 45, cupY + 35, 40, 18, Math.PI / 6, 0, Math.PI * 2);
      ctx.fill();

      // Cup body
      const cupGrad = ctx.createLinearGradient(cupX - 30, cupY, cupX + 30, cupY);
      cupGrad.addColorStop(0, "#d5cfc5");
      cupGrad.addColorStop(0.5, "#a8a297");
      cupGrad.addColorStop(1, "#545049");
      ctx.fillStyle = cupGrad;
      ctx.beginPath();
      ctx.ellipse(cupX, cupY, 32, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cold Coffee Liquid inside
      ctx.fillStyle = "#26170d";
      ctx.beginPath();
      ctx.ellipse(cupX - 2, cupY - 2, 26, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 200, 140, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 6. Sawdust Particles Scattered on Metal
      ctx.fillStyle = "rgba(230, 185, 120, 0.65)";
      for (let s = 0; s < 120; s++) {
        const sx = (Math.sin(s * 99) * 0.5 + 0.5) * width;
        const sy = (Math.cos(s * 33) * 0.5 + 0.5) * height;
        const sz = (s % 3) + 1;
        ctx.fillRect(sx, sy, sz, sz + 0.5);
      }

      // 7. Metal Tape Measure (Bottom Right)
      const tapeX = width * 0.72;
      const tapeY = height * 0.75;
      // Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(tapeX + 15, tapeY + 15, 65, 55);
      // Tape Body
      const tapeGrad = ctx.createLinearGradient(tapeX, tapeY, tapeX + 60, tapeY + 50);
      tapeGrad.addColorStop(0, "#eab308");
      tapeGrad.addColorStop(0.7, "#ca8a04");
      tapeGrad.addColorStop(1, "#854d0e");
      ctx.fillStyle = tapeGrad;
      ctx.fillRect(tapeX, tapeY, 60, 50);
      ctx.fillStyle = "#1c1917";
      ctx.fillRect(tapeX + 10, tapeY + 10, 40, 30);
      ctx.fillStyle = "#a8a29e";
      ctx.fillRect(tapeX - 15, tapeY + 32, 20, 6);

      // 8. Phone Buzzing & Incoming Call logic
      const phoneX = width * 0.34;
      const phoneY = height * 0.44;
      const phoneW = 145;
      const phoneH = 265;

      let buzzX = 0;
      let buzzY = 0;
      let isBuzzing = false;
      let screenState: "off" | "ringing" | "dark" = "off";

      if ((currentTime >= 4.5 && currentTime <= 6.2) || (currentTime >= 7.5 && currentTime <= 9.2)) {
        isBuzzing = true;
        buzzX = (Math.random() - 0.5) * 5;
        buzzY = (Math.random() - 0.5) * 5;
        screenState = "ringing";
      } else if (currentTime > 4.5 && currentTime < 10.5) {
        screenState = "ringing";
      } else if (currentTime >= 10.5) {
        screenState = "dark";
      } else {
        screenState = "off";
      }

      const pX = phoneX + buzzX;
      const pY = phoneY + buzzY;

      // Long Phone Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
      ctx.beginPath();
      ctx.moveTo(pX + phoneW, pY);
      ctx.lineTo(pX + phoneW + 110, pY + 70);
      ctx.lineTo(pX + phoneW + 110, pY + phoneH + 70);
      ctx.lineTo(pX, pY + phoneH);
      ctx.closePath();
      ctx.fill();

      // Phone Body Frame
      ctx.fillStyle = "#1e242b";
      ctx.beginPath();
      ctx.roundRect(pX, pY, phoneW, phoneH, 22);
      ctx.fill();

      // COOL MINT RIM LIGHT ON PHONE EDGE (#5effb4)
      ctx.strokeStyle = screenState === "ringing" ? "#5effb4" : "rgba(94, 255, 180, 0.45)";
      ctx.lineWidth = isBuzzing ? 3.5 : 2;
      ctx.shadowColor = "#5effb4";
      ctx.shadowBlur = isBuzzing ? 18 : 6;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Screen Surface
      const screenMargin = 6;
      const sX = pX + screenMargin;
      const sY = pY + screenMargin;
      const sW = phoneW - screenMargin * 2;
      const sH = phoneH - screenMargin * 2;

      if (screenState === "ringing") {
        const screenGrad = ctx.createLinearGradient(sX, sY, sX, sY + sH);
        screenGrad.addColorStop(0, "#081c16");
        screenGrad.addColorStop(0.5, "#0b2b21");
        screenGrad.addColorStop(1, "#05130e");
        ctx.fillStyle = screenGrad;
        ctx.beginPath();
        ctx.roundRect(sX, sY, sW, sH, 16);
        ctx.fill();

        const pulse = Math.abs(Math.sin(currentTime * 8));
        ctx.fillStyle = `rgba(94, 255, 180, ${0.15 + pulse * 0.25})`;
        ctx.fillRect(sX, sY, sW, sH);

        // Phone Notch
        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.roundRect(sX + sW / 2 - 20, sY + 8, 40, 10, 5);
        ctx.fill();

        // Screen Text
        ctx.fillStyle = "#5effb4";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText("INCOMING CALL", sX + sW / 2, sY + 45);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText("Homeowner", sX + sW / 2, sY + 70);

        ctx.fillStyle = "rgba(244, 246, 238, 0.7)";
        ctx.font = "10px sans-serif";
        ctx.fillText("Florida • ", sX + sW / 2, sY + 88);

        ctx.strokeStyle = "rgba(94, 255, 180, 0.8)";
        ctx.lineWidth = 1.5;
        const waveR = 20 + (currentTime * 25) % 35;
        ctx.beginPath();
        ctx.arc(sX + sW / 2, sY + 135, waveR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(sX + 32, sY + sH - 35, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#5effb4";
        ctx.beginPath();
        ctx.arc(sX + sW - 32, sY + sH - 35, 16, 0, Math.PI * 2);
        ctx.fill();
      } else if (screenState === "dark") {
        ctx.fillStyle = "#090c0f";
        ctx.beginPath();
        ctx.roundRect(sX, sY, sW, sH, 16);
        ctx.fill();

        ctx.fillStyle = "rgba(229, 72, 77, 0.2)";
        ctx.fillRect(sX + 10, sY + 40, sW - 20, 48);
        ctx.strokeStyle = "#e5484d";
        ctx.lineWidth = 1;
        ctx.strokeRect(sX + 10, sY + 40, sW - 20, 48);

        ctx.fillStyle = "#e5484d";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText("MISSED CALL (1)", sX + sW / 2, sY + 58);

        ctx.fillStyle = "#f4f6ee";
        ctx.font = "10px sans-serif";
        ctx.fillText("Homeowner - 10:42 AM", sX + sW / 2, sY + 75);
      } else {
        ctx.fillStyle = "#0c0e12";
        ctx.beginPath();
        ctx.roundRect(sX, sY, sW, sH, 16);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        ctx.font = "bold 16px monospace";
        ctx.textAlign = "center";
        ctx.fillText("07:45", sX + sW / 2, sY + 60);
      }

      // 9. Floating Dust Motes
      dustMotesRef.current.forEach((mote) => {
        let currY = (mote.initY + mote.driftY * currentTime) % 1;
        if (currY < 0) currY += 1;

        let currX = (mote.initX + mote.driftX * currentTime + Math.sin(currentTime * 0.8 + mote.phase) * 0.02) % 1;
        if (currX < 0) currX += 1;

        const mx = currX * width;
        const my = currY * height;

        ctx.fillStyle = `rgba(255, 215, 140, ${mote.opacity * 0.85})`;
        ctx.beginPath();
        ctx.arc(mx, my, mote.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 10. Florida Heat Haze Shimmer Effect
      ctx.fillStyle = "rgba(255, 180, 100, 0.03)";
      for (let h = 0; h < height; h += 8) {
        const shimmerOffset = Math.sin(currentTime * 4 + h * 0.05) * 4;
        ctx.fillRect(shimmerOffset, h, width, 4);
      }

      // 11. Optional 35mm Grain Overlay & Vignette
      if (showGrain) {
        const vigGrad = ctx.createRadialGradient(
          width / 2,
          height / 2,
          width * 0.35,
          width / 2,
          height / 2,
          width * 0.75
        );
        vigGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
        vigGrad.addColorStop(1, "rgba(0, 0, 0, 0.65)");
        ctx.fillStyle = vigGrad;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.restore();
    };

    render();
  }, [currentTime, showGrain]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const formattedTime = (sec: number) => {
    const s = Math.floor(sec);
    const ms = Math.floor((sec - s) * 10);
    return `00:${s < 10 ? "0" : ""}${s}.${ms}`;
  };

  return (
    <section
      aria-label={ariaLabel ?? title ?? label}
      data-terrain="valley"
      className={cn("relative z-10 overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass relative mx-auto w-[var(--container)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <CornerTicks />

        {/* Section Header */}
        <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            <p aria-hidden="true">+</p>
            <ScrambleLabel text={label} duration={0.6} />
          </div>

          <motion.div initial={prefersReducedMotion ? false : "off"} whileInView="on" viewport={{ once: true }} className="flex items-start">
            <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
              <motion.h2
                variants={{ off: { y: "110%" }, on: { y: "0%" } }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 }}
                className="text-balance text-[length:var(--text-h1)] [overflow-wrap:anywhere]"
              >
                {title}
              </motion.h2>
            </div>
          </motion.div>

          {subtitle && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
              className="max-w-[48ch] text-balance text-[length:var(--text-body)] text-muted-foreground"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {/* Interactive 9:16 Vertical Scene Grid */}
        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-[var(--gap)] lg:grid-cols-12 lg:items-start">
          {/* Left Column: 9:16 Vertical Scene Canvas Frame */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
              className="kit-card relative w-full max-w-[360px] border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] p-3 overflow-hidden shadow-2xl"
            >
              <CornerTicks size="0.625rem" />

              {/* HUD Header Bar */}
              <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-2 mb-2 font-mono text-[length:var(--text-label)] uppercase">
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  35mm / 9:16
                </span>
                <span className="text-muted-foreground">{formattedTime(currentTime)} / 00:15.0</span>
              </div>

              {/* HTML5 Canvas Surface */}
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#07080a]">
                <canvas
                  ref={canvasRef}
                  width={380}
                  height={675}
                  className="w-full h-full object-cover"
                />

                {/* Status Banner when call disconnects */}
                {currentTime >= 10.5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-4 left-3 right-3 z-20 p-3 bg-background/90 backdrop-blur-md border border-destructive/40 text-center"
                  >
                    <div className="inline-flex items-center gap-1.5 text-destructive font-mono text-[length:var(--text-label)] uppercase font-semibold mb-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Nobody Picked Up
                    </div>
                    <p className="text-[length:var(--text-small)] text-foreground">
                      The homeowner called a competitor. $5,000 project lost.
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Timeline Scrubber & Controls */}
              <div className="mt-3 flex flex-col gap-2 pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]">
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-input accent-accent cursor-pointer rounded-none"
                />

                <div className="flex items-center justify-between gap-2 font-mono text-[length:var(--text-label)]">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>

                    <button
                      onClick={() => setCurrentTime(0)}
                      className="p-1.5 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] text-muted-foreground hover:text-foreground transition-colors"
                      title="Restart continuous 15s push-in"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setShowGrain(!showGrain)}
                      className={cn(
                        "px-2 py-1 uppercase text-[10px] transition-colors border",
                        showGrain
                          ? "bg-accent/15 border-accent/40 text-accent"
                          : "border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] text-muted-foreground"
                      )}
                    >
                      35mm Grain
                    </button>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] text-muted-foreground hover:text-foreground transition-colors"
                      title={isMuted ? "Unmute buzz audio" : "Mute audio"}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Scene Breakdown & DigiMade Solution */}
          <div className="lg:col-span-6 flex flex-col gap-[var(--gap)]">
            {/* Breakdown Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.25 }}
              className="kit-card relative p-[clamp(1.25rem,2.5vw,2rem)] border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] flex flex-col gap-4"
            >
              <CornerTicks size="0.75rem" />

              <div className="flex items-center justify-between border-b border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] pb-3">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                  <PhoneIncoming className="w-4 h-4 text-accent" />
                  Cinematic Scene Breakdown
                </h3>
                <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                  Continuous 12" Push In
                </span>
              </div>

              <ul className="flex flex-col gap-3 font-sans text-[length:var(--text-body)] text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 font-mono text-accent select-none">+</span>
                  <div>
                    <strong className="text-foreground">Setting:</strong> Tailgate of work truck at golden hour in Florida heat haze.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 font-mono text-accent select-none">+</span>
                  <div>
                    <strong className="text-foreground">Props:</strong> Sawdust scattered, tape measure, coffee cup gone cold, breathing tarp.
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 font-mono text-accent select-none">+</span>
                  <div>
                    <strong className="text-foreground">Lighting:</strong> Low warm sun from camera left, cool mint rim light on phone edge (<code className="font-mono text-accent text-xs">#5effb4</code>).
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 font-mono text-destructive select-none">+</span>
                  <div>
                    <strong className="text-foreground">Outcome:</strong> Phone buzzes twice with "Incoming call - Homeowner", screen goes dark. Nobody picks up. Money walks away.
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* DigiMade AI Solution Highlight Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
              className="kit-card relative p-[clamp(1.25rem,2.5vw,2rem)] border border-accent/30 bg-accent/5 flex flex-col gap-4"
            >
              <CornerTicks size="0.75rem" />

              <div className="flex items-center gap-2 text-accent font-mono text-[length:var(--text-label)] uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Never Miss a Job Again</span>
              </div>

              <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground">
                DigiMade AI Receptionist answers in under 1 second
              </h4>

              <p className="text-[length:var(--text-body)] text-muted-foreground">
                While you are on the roof or under the hood, DigiMade greets callers with natural human warmth, schedules consultations, and logs leads directly to your CRM.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                {primaryButtonText && (
                  <a href={primaryButtonHref} className="btn-primary min-w-[10rem] justify-center text-center">
                    <span className="btn-label">{primaryButtonText}</span>
                  </a>
                )}
                {secondaryButtonText && (
                  <a href={secondaryButtonHref} className="btn-secondary min-w-[10rem] justify-center text-center">
                    <span className="btn-label">{secondaryButtonText}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
