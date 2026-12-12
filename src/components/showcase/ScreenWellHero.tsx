import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Action = { text: string; href: string };

type ScreenWellHeroProps = {
  screens?: string[];
  titleTop?: string;
  titleBottom?: string;
  description?: string;
  readout?: { value: string; label: string };
  beacon?: { label: string; coordinates: string; elevation?: number };
  primaryButton?: Action;
  secondaryButton?: Action;
  length?: number;
  scrollLabel?: string;
  ariaLabel?: string;
  className?: string;
  titleClassName?: string;
};

const DEFAULT_SITE_SCREENS = [
  "https://img.b2bpic.net/free-photo/group-young-businesspeople-meeting-office_171337-7269.jpg",
  "https://img.b2bpic.net/free-photo/blue-abstract-cascade-by-optical-fibers_23-2148241297.jpg",
  "https://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-48896.jpg",
  "https://img.b2bpic.net/free-photo/cloud-storage-banner-background-remixed-from-public-domain-by-nasa_53876-104239.jpg",
  "https://img.b2bpic.net/free-photo/outgoing-call-calling-communication-concept_53876-125180.jpg",
  "https://img.b2bpic.net/free-photo/close-up-beautiful-optical-fiber-details_23-2149212569.jpg",
  "https://img.b2bpic.net/free-photo/portrait-person-working-while-standing_23-2148961754.jpg",
  "https://img.b2bpic.net/free-photo/side-view-woman-working-from-home_23-2149476692.jpg",
  "https://img.b2bpic.net/free-photo/happy-elderly-man-sitting-armchair-using-digital-tablet_23-2147859722.jpg",
  "https://img.b2bpic.net/free-photo/young-beauty-woman-working-laptop-coffee-shop_231208-4722.jpg",
  "https://img.b2bpic.net/free-photo/confident-businessman-smiling_107420-84734.jpg",
];

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.42;
const TICKS = 31;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function createTechCanvasTexture(
  index: number,
  themeColors?: { bg?: string; card?: string; accent?: string; fg?: string }
): THREE.CanvasTexture {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const bgColor = themeColors?.bg || "#08090d";
  const cardColor = themeColors?.card || "#12141a";
  const accentColor = themeColors?.accent || "#5effb4";
  const fgColor = themeColors?.fg || "#f4f6ee";

  // Background gradient matching section background and card
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, bgColor);
  bgGrad.addColorStop(1, cardColor);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Border glow using accent color
  ctx.strokeStyle = accentColor;
  ctx.globalAlpha = 0.25;
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.globalAlpha = 1.0;

  // Grid pattern using foreground color
  ctx.strokeStyle = fgColor;
  ctx.globalAlpha = 0.04;
  ctx.lineWidth = 1;
  for (let x = 30; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 30; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1.0;

  // Presets derived ONLY from existing site headings, features and metrics
  const presets = [
    { label: "24/7 RECEPTION", sub: "Digimade Reception", val: "24/7" },
    { label: "ZERO MISSED CALLS", sub: "San Francisco HQ", val: "ONLINE" },
    { label: "TRANSPARENT PRICING", sub: "Digimade Subscription", val: "$20/mo" },
    { label: "ONE-TIME SETUP", sub: "Onboarding Package", val: "$29.99" },
    { label: "BANK-GRADE ENCRYPTION", sub: "Digimade Security", val: "SECURE" },
    { label: "NEAR-ZERO LATENCY", sub: "Voice Engine", val: "AI VOICE" },
  ];
  const p = presets[index % presets.length];

  // Header line
  ctx.fillStyle = accentColor;
  ctx.font = "600 16px 'Martian Mono', monospace";
  ctx.fillText(`// DIGIMADE [0${(index % 9) + 1}]`, 30, 50);

  ctx.fillStyle = fgColor;
  ctx.font = "700 24px 'Space Grotesk', sans-serif";
  ctx.fillText(p.label, 30, 95);

  ctx.fillStyle = fgColor;
  ctx.globalAlpha = 0.7;
  ctx.font = "400 14px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(p.sub, 30, 125);
  ctx.globalAlpha = 1.0;

  // Waveform graph
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const startY = 240;
  for (let x = 30; x < w - 30; x += 15) {
    const py = startY + Math.sin(x * 0.05 + index) * 35 + Math.cos(x * 0.02) * 15;
    if (x === 30) ctx.moveTo(x, py);
    else ctx.lineTo(x, py);
  }
  ctx.stroke();

  // Big metric readout
  ctx.fillStyle = accentColor;
  ctx.font = "700 48px 'Space Grotesk', sans-serif";
  ctx.fillText(p.val, 30, 340);

  ctx.fillStyle = fgColor;
  ctx.globalAlpha = 0.4;
  ctx.font = "400 12px 'Martian Mono', monospace";
  ctx.fillText("N 37.78 / W 122.39", w - 210, 340);
  ctx.globalAlpha = 1.0;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(2, 2, w - 4, h - 4, 16);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

export default function ScreenWellHero({
  screens = DEFAULT_SITE_SCREENS,
  titleTop = "24/7 Reception",
  titleBottom = "Zero Missed Calls",
  description = "Digimade handles inquiries and routes calls with human-like warmth around the clock.",
  readout = {
    value: "99.8%",
    label: "First-call resolution rate across calls",
  },
  beacon = {
    label: "San Francisco HQ",
    coordinates: "N 37.78 / W 122.39",
    elevation: 15,
  },
  primaryButton = {
    text: "Book a demo",
    href: "#cta",
  },
  secondaryButton = {
    text: "Explore features",
    href: "#gallery",
  },
  length = 2.2,
  scrollLabel = "Scroll to explore",
  ariaLabel = "Hero Screen Tunnel",
  className,
  titleClassName,
}: ScreenWellHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const elevRef = useRef<HTMLParagraphElement>(null);
  const go = true;

  const elevation = beacon?.elevation;

  useEffect(() => {
    const el = elevRef.current;
    if (!el || elevation === undefined) return;
    const write = () => {
      const t = performance.now() / 1000;
      el.textContent = `Elev ${(elevation + Math.sin(t * 0.7) * 0.18 + Math.sin(t * 2.3) * 0.04).toFixed(2)} m`;
    };
    write();
    const id = window.setInterval(write, 1100);
    return () => window.clearInterval(id);
  }, [elevation]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const isMobile = window.innerWidth < 768;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 12 : 15;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.6;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const rootStyle = getComputedStyle(document.documentElement);
    const sectionBg = getComputedStyle(section).backgroundColor;
    const bgVal = (sectionBg && sectionBg !== "transparent" && sectionBg !== "rgba(0, 0, 0, 0)")
      ? sectionBg
      : (rootStyle.getPropertyValue("--background").trim() || "#08090d");
    const tone = new THREE.Color(bgVal);

    const themeColors = {
      bg: bgVal,
      card: rootStyle.getPropertyValue("--card").trim() || "#12141a",
      accent: rootStyle.getPropertyValue("--background-accent").trim() || rootStyle.getPropertyValue("--accent").trim() || "#5effb4",
      fg: rootStyle.getPropertyValue("--foreground").trim() || "#f4f6ee",
    };

    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(tone, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(tone, 3, 26);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 4, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: tone, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];

    const baseTextures = screens.map((src, idx) => {
      let t: THREE.Texture;
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src) || src.startsWith("video://")) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.currentTime = Math.random() * 4;
        videos.push(video);
        t = new THREE.VideoTexture(video);
      } else {
        const fallbackTex = createTechCanvasTexture(idx, themeColors);
        t = textureLoader.load(
          src,
          undefined,
          undefined,
          () => {
            // If image fails CORS or loading, fallback gracefully to tech canvas
            t.image = fallbackTex.image;
            t.needsUpdate = true;
          }
        );
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return t;
    });

    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();

    const filmWaves = new FilmWaves();
    filmWaves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>\nuniform float uAspect;\n${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    const siteAt: number[][] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount && baseTextures.length; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    for (let ring = 0; ring < siteAt.length; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        if (!material) {
          const map = isVideo ? base : base.clone();
          if (!isVideo) {
            map.repeat.set(1, 0.72);
            map.offset.set(0, 0.28 * hash(ring * 31 + slot));
          }
          material = new THREE.MeshBasicMaterial({
            map,
            alphaMap: roundedMask,
            color: 0xf4f6ee,
            transparent: true,
            depthTest: false,
            depthWrite: false,
          });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }
        const mesh = new THREE.Mesh(geometry, material);
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        mesh.userData.phase = ring * 1.7 + a * 3;
        mesh.userData.still = !isVideo;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const twist = rings.map((_, i) => (i % 2 === 0 ? 1 : -1) * (0.25 + (i / ringCount) * 0.35));
    let lastCopy = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new THREE.Vector2(9, 9);
    const canvasEl = renderer.domElement;

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      const rect = canvasEl.getBoundingClientRect();
      hover.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const p = progressFromScroll();

      const scale = (1 - 0.24 * range(p, 0, 0.8)).toFixed(3);
      const alpha = (1 - range(p, 0.55, 0.85)).toFixed(3);
      if (copyRef.current && scale + alpha !== lastCopy) {
        lastCopy = scale + alpha;
        copyRef.current.style.transform = `scale(${scale})`;
        copyRef.current.style.opacity = alpha;
      }

      for (let i = 0; i < rings.length; i++) rings[i].rotation.y = p * twist[i];

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));

      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 2.9, p);
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = p * 1.5;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.9, camY - 10, pointer.y * 0.9);

      for (const ring of rings) {
        for (const child of ring.children) {
          const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
          if (!mesh.userData.still) continue;
          mesh.material.map!.offset.y = 0.28 * (0.5 + 0.5 * Math.sin(mesh.userData.phase + p * 14));
        }
      }

      const onCanvas = Math.abs(hover.x) <= 1 && Math.abs(hover.y) <= 1;
      filmWaves.update(now, hover.x * press.uAspect.value, hover.y, onCanvas);

      if (!lost) renderer.render(scene, camera);

      const fadeValue = (0.55 * range(p, 0.7, 1)).toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) fadeRef.current.style.opacity = fadeValue;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      baseTextures.forEach((t) => t.dispose());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      geometry.dispose();
      roundedMask.dispose();
      shaft.geometry.dispose();
      shaft.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [screens]);

  const ruler = (bright: boolean) => (
    <div className="flex h-[0.75rem] items-end justify-between">
      {Array.from({ length: TICKS }, (_, i) => (
        <div key={i} className={`w-px ${bright ? "bg-accent" : "bg-foreground/35"} ${i % 5 === 0 ? "h-full" : "h-1/2"}`} />
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={cn("relative bg-background text-foreground overflow-x-clip", className)}
      style={{ height: `${Math.max(1.5, length) * 100}svh` }}
      aria-label={ariaLabel}
      data-scene
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* WebGL tunnel host */}
        <div ref={canvasHostRef} className="absolute inset-0 z-0" />

        {/* Ambient radial vignette overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--background)_45%,transparent)_0%,transparent_50%,color-mix(in_srgb,var(--background)_85%,transparent)_100%)]" />

        {/* Scroll fade backdrop overlay */}
        <div ref={fadeRef} className="pointer-events-none absolute inset-0 z-10 bg-background opacity-0" />

        {/* HUD Beacon readout badge (Top-Left) */}
        {beacon && (
          <div className="pointer-events-none absolute left-[clamp(1rem,4vw,3rem)] top-[clamp(5rem,7.5svh,7rem)] z-20 hidden md:block">
            <div className="relative flex w-[11.5rem] flex-col gap-1 border border-foreground/15 bg-background/60 px-3 py-2.5 backdrop-blur-md">
              <CornerTicks show={go} delay={0.2} size="0.5rem" />
              <p className="text-[0.6875rem] uppercase leading-none text-muted-foreground">+ {beacon.label}</p>
              <p className="whitespace-nowrap font-mono text-[0.6875rem] uppercase leading-none text-foreground">{beacon.coordinates}</p>
              <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-accent animate-pulse" />
                <p ref={elevRef} className="whitespace-nowrap font-mono text-[0.6875rem] uppercase leading-none text-muted-foreground" />
              </div>
            </div>
          </div>
        )}

        {/* Content Container (Sinks and scales into tunnel on scroll) */}
        <div
          ref={copyRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center will-change-transform"
        >
          <div className="relative mx-auto flex w-[var(--container)] flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <h1
                className={cn(
                  "max-w-[16ch] text-balance font-normal leading-[0.93] tracking-[-0.035em] text-foreground [font-family:var(--font-heading)] [filter:drop-shadow(0_10px_40px_color-mix(in_srgb,var(--background)_80%,transparent))]",
                  "text-[length:clamp(2.75rem,1.83rem+4.22vw,5.75rem)]",
                  titleClassName
                )}
              >
                {titleTop && <span>{titleTop}</span>}
                {titleTop && titleBottom && <br />}
                {titleBottom && <span className="text-foreground">{titleBottom}</span>}
              </h1>

              {description && (
                <p className="max-w-[36ch] text-balance font-sans text-[length:clamp(0.9375rem,0.9rem+0.12vw,1.0625rem)] leading-[1.3] text-foreground/85 md:max-w-[44ch]">
                  {description}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            {(primaryButton || secondaryButton) && (
              <div className="pointer-events-auto mt-2 flex flex-wrap justify-center gap-3">
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary min-w-[10rem]">
                    <span className="btn-label">{primaryButton.text}</span>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary min-w-[10rem]">
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </div>
            )}

            {/* Sub-readout Card */}
            {readout && (
              <div className="pointer-events-auto mt-2 relative grid grid-cols-[auto_minmax(0,1fr)] border border-foreground/15 bg-background/70 backdrop-blur-md max-w-sm">
                <CornerTicks show={go} delay={0.4} size="0.5rem" />
                <div className="flex flex-col items-center justify-center gap-1.5 border-r border-foreground/15 px-3.5 py-2.5">
                  <div aria-hidden="true" className="relative size-5 rounded-full border border-foreground/60">
                    <div className="absolute inset-x-[-0.25rem] top-1/2 h-px -translate-y-1/2 bg-foreground/60" />
                    <div className="absolute inset-y-[-0.25rem] left-1/2 w-px -translate-x-1/2 bg-foreground/60" />
                  </div>
                  <p className="whitespace-nowrap font-mono text-[0.6875rem] uppercase leading-none text-accent">{readout.value}</p>
                </div>
                <div className="flex items-center px-3.5 py-2.5 text-left">
                  <ScrambleLabel
                    text={readout.label}
                    start={go}
                    duration={0.6}
                    className="text-[0.6875rem] uppercase leading-[1.25] text-foreground/90 [overflow-wrap:anywhere]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator (Bottom) */}
        {scrollLabel && (
          <div className="pointer-events-none absolute bottom-[clamp(1.5rem,4svh,2.5rem)] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
            <div className="w-[clamp(8rem,12vw,10rem)]">{ruler(true)}</div>
            <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-muted-foreground tracking-wider">
              {scrollLabel}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
