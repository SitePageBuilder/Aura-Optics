import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import CameraModel from "@/components/models/CameraModel";
import { Camera, ZoomIn, ZoomOut, Aperture, ChevronDown, Sliders, Play, Pause, Sparkles } from "lucide-react";

type ButtonProps = { text: string; href: string };

type HeroCameraZoomProps = {
  tag?: ButtonProps;
  title?: string;
  description?: string;
  primaryButton?: ButtonProps;
  secondaryButton?: ButtonProps;
};

const LANDSCAPE_IMAGE = "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600";

function StudioLights() {
  return (
    <Environment resolution={256}>
      <color attach="background" args={[0.03, 0.05, 0.09]} />
      <Lightformer form="rect" intensity={3.5} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer form="rect" intensity={2.8} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[2, 6, 1]} />
      <Lightformer form="rect" intensity={2.8} position={[4, 1, 2]} rotation-y={-Math.PI / 2} scale={[2, 6, 1]} />
      <Lightformer form="rect" intensity={1.8} position={[0, -2, -4]} scale={[6, 2, 1]} />
    </Environment>
  );
}

function ScrollZoomController({ progress }: { progress: number }) {
  useFrame(({ camera }) => {
    // progress = 0: zoomed in close to the LCD screen (z = 2.05, y = -0.05)
    // progress = 1: pulled back studio view (z = 6.8, y = 0)
    const targetZ = THREE.MathUtils.lerp(2.05, 6.8, progress);
    const targetY = THREE.MathUtils.lerp(-0.05, 0, progress);

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.14);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.14);
    camera.lookAt(0, targetY, 0);
  });

  return null;
}

function AnimatedCameraModel({ progress, imageUrl }: { progress: number; imageUrl: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // progress = 0: facing LCD screen straight at viewer [0, Math.PI, 0]
    // progress = 1: rotated 3/4 camera studio angle [0.18, Math.PI - 0.45, 0.04]
    const targetRotX = THREE.MathUtils.lerp(0, 0.18, progress);
    const targetRotY = THREE.MathUtils.lerp(Math.PI, Math.PI - 0.45, progress);
    const targetRotZ = THREE.MathUtils.lerp(0, 0.04, progress);

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.14);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.14);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.14);
  });

  return (
    <Float speed={progress > 0.4 ? 1.5 : 0} rotationIntensity={0.25 * progress} floatIntensity={0.4 * progress}>
      <group ref={groupRef}>
        <CameraModel color="rgb(20, 24, 33)" imageUrl={imageUrl} />
      </group>
    </Float>
  );
}

export default function HeroCameraZoom({
  tag = { text: "AURA OPTICS • FLAGSHIP 102MP SENSOR", href: "#cameras" },
  title = "Unrivaled Detail. Captured in 8K.",
  description = "Experience cinema-grade 102MP clarity. Initial landscape view automatically zooms out into the 3D camera display screen when you scroll.",
  primaryButton = { text: "Explore Camera Lineup", href: "#cameras" },
  secondaryButton = { text: "Sensor Specifications", href: "#specs" },
}: HeroCameraZoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualProgress, setManualProgress] = useState<number | null>(null);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [focusPoint, setFocusPoint] = useState({ x: 50, y: 45 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isPlayingDemo && manualProgress === null) {
      setScrollProgress(Math.min(Math.max(latest, 0), 1));
    }
  });

  // Effective progress combines scroll, manual button overrides, and auto demo
  const activeProgress = manualProgress !== null ? manualProgress : scrollProgress;

  // Auto-play demo mode loop
  useEffect(() => {
    if (!isPlayingDemo) return;
    let frameId: number;
    let startTime: number | null = null;
    const duration = 4000; // 4 second full zoom cycle

    const animateDemo = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) % duration;
      // Ping-pong sine wave 0 -> 1 -> 0
      const phase = Math.sin((elapsed / duration) * Math.PI);
      setManualProgress(phase);
      frameId = requestAnimationFrame(animateDemo);
    };

    frameId = requestAnimationFrame(animateDemo);
    return () => cancelAnimationFrame(frameId);
  }, [isPlayingDemo]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setFocusPoint({ x: Math.round(x), y: Math.round(y) });
  };

  const handleSetTargetZoom = (target: number) => {
    setIsPlayingDemo(false);
    setManualProgress(target);
  };

  const toggleDemo = () => {
    if (isPlayingDemo) {
      setIsPlayingDemo(false);
      setManualProgress(null);
    } else {
      setIsPlayingDemo(true);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[220vh] bg-[#080b11] text-[#f1f5f9] border-b border-[#1e293b]"
    >
      {/* Sticky Container pinning the viewport scene during scroll zoom */}
      <div className="sticky top-0 h-svh w-full flex flex-col justify-between pt-[3.5rem] pb-[2rem] overflow-hidden">
        {/* Subtle Background Glow & Grid */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,#1e293b_0%,transparent_70%)] opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1f293d0d_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0d_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        {/* Top Header Content */}
        <div className="relative z-10 mx-auto w-[var(--container)] flex flex-col items-center text-center px-4 shrink-0">
          {/* Brand Chip */}
          {tag && (
            <a
              href={tag.href}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e293b]/80 border border-[#334155] text-xs font-mono uppercase tracking-wider text-[#38bdf8] hover:bg-[#334155] transition-colors mb-3"
            >
              <Aperture className="size-3.5 animate-spin-slow text-[#38bdf8]" />
              <span>{tag.text}</span>
            </a>
          )}

          {/* Headline */}
          <h1 className="max-w-[16em] text-[length:var(--text-display)] font-heading font-medium tracking-tight leading-[1.05] text-balance mb-3 bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            {title}
          </h1>

          {/* Description */}
          <p className="max-w-[34rem] text-[length:var(--text-body)] leading-relaxed text-[#94a3b8] mb-4 text-balance">
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={primaryButton.href} className="btn-primary">
              <span className="btn-label">{primaryButton.text}</span>
            </a>
            <a href={secondaryButton.href} className="btn-secondary">
              <span className="btn-label">{secondaryButton.text}</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Showcase Frame with Scroll-Driven Zoom */}
        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 flex-1 min-h-[340px] max-h-[480px] my-2 flex flex-col">
          {/* Top HUD Controls Bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#0f172a]/95 backdrop-blur-md rounded-t-xl border border-b-0 border-[#1e293b] text-xs font-mono text-[#94a3b8]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[#38bdf8]">
                <span className="size-2 rounded-full bg-[#38bdf8] animate-pulse" />
                8K RAW 60FPS
              </span>
              <span className="hidden sm:inline-block text-[#475569]">|</span>
              <span className="hidden sm:inline-block">ISO 100 • 50mm f/1.2 • 1/8000s</span>
            </div>

            {/* View Mode & Auto Demo Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSetTargetZoom(0)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-all ${
                  activeProgress < 0.2
                    ? "bg-[#2563eb] text-white shadow-sm font-medium"
                    : "bg-[#1e293b]/70 text-[#94a3b8] hover:text-white"
                }`}
              >
                <ZoomIn className="size-3" />
                <span>100% Crop</span>
              </button>

              <button
                onClick={toggleDemo}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-all ${
                  isPlayingDemo
                    ? "bg-[#0ea5e9] text-white shadow-sm font-medium animate-pulse"
                    : "bg-[#1e293b]/70 text-[#38bdf8] hover:text-white"
                }`}
              >
                {isPlayingDemo ? <Pause className="size-3" /> : <Play className="size-3" />}
                <Sparkles className="size-3 text-amber-300" />
                <span className="hidden sm:inline">{isPlayingDemo ? "Pause Demo" : "Auto Zoom Demo"}</span>
              </button>

              <button
                onClick={() => handleSetTargetZoom(1)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-all ${
                  activeProgress >= 0.8
                    ? "bg-[#2563eb] text-white shadow-sm font-medium"
                    : "bg-[#1e293b]/70 text-[#94a3b8] hover:text-white"
                }`}
              >
                <ZoomOut className="size-3" />
                <span>3D Camera</span>
              </button>

              {/* Scroll Progress Bar indicator */}
              <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-[#334155]">
                <Sliders className="size-3 text-[#38bdf8]" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={Math.round(activeProgress * 100)}
                  onChange={(e) => handleSetTargetZoom(Number(e.target.value) / 100)}
                  className="w-16 h-1.5 accent-[#38bdf8] bg-[#1e293b] rounded-full cursor-pointer"
                />
                <span className="text-[10px] text-[#38bdf8] font-mono min-w-[2.2rem]">
                  {Math.round(activeProgress * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Canvas & Showcase Frame Area */}
          <div
            onMouseMove={handleMouseMove}
            className="relative flex-1 w-full bg-[#020408] rounded-b-xl border border-[#1e293b] overflow-hidden shadow-2xl group"
          >
            {/* 3D R3F Canvas showing the Zooming Camera & Screen Texture */}
            <div className="absolute inset-0 z-0 bg-[#060910]">
              <Canvas
                camera={{ position: [0, 0, 6.8], fov: 32 }}
                gl={{ antialias: true }}
                onCreated={({ gl }) => {
                  gl.toneMapping = THREE.ACESFilmicToneMapping;
                  gl.toneMappingExposure = 1.1;
                }}
              >
                <StudioLights />
                <ScrollZoomController progress={activeProgress} />
                <AnimatedCameraModel progress={activeProgress} imageUrl={LANDSCAPE_IMAGE} />
              </Canvas>
            </div>

            {/* Viewfinder Overlay - Seamless 2D Landscape Image that scales down as progress increases */}
            <motion.div
              style={{
                opacity: Math.max(0, 1 - activeProgress * 3.5),
                scale: 1 + activeProgress * 0.4,
              }}
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              <img
                src={LANDSCAPE_IMAGE}
                alt="Landscape Viewfinder Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
            </motion.div>

            {/* AF Tracking Reticle & Viewfinder HUD (Visible when zoomed near 100% crop) */}
            <motion.div
              style={{ opacity: Math.max(0, 1 - activeProgress * 2.5) }}
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              {/* AF Tracking Box */}
              <div
                className="absolute size-20 -translate-x-1/2 -translate-y-1/2 border border-[#38bdf8]/90 transition-all duration-150 ease-out flex items-center justify-center"
                style={{ left: `${focusPoint.x}%`, top: `${focusPoint.y}%` }}
              >
                <div className="size-2 bg-[#38bdf8] rounded-full animate-ping opacity-75" />
                <div className="absolute top-0 left-0 size-2 border-t-2 border-l-2 border-[#38bdf8]" />
                <div className="absolute top-0 right-0 size-2 border-t-2 border-r-2 border-[#38bdf8]" />
                <div className="absolute bottom-0 left-0 size-2 border-b-2 border-l-2 border-[#38bdf8]" />
                <div className="absolute bottom-0 right-0 size-2 border-b-2 border-r-2 border-[#38bdf8]" />
                <span className="absolute -top-5 left-0 text-[10px] font-mono bg-black/80 px-1 text-[#38bdf8] rounded border border-[#38bdf8]/40">
                  AF-C [{focusPoint.x}%]
                </span>
              </div>

              {/* Viewfinder Top Metrics HUD */}
              <div className="absolute top-3 inset-x-3 flex items-center justify-between text-xs font-mono text-white/90 drop-shadow">
                <div className="flex items-center gap-2 bg-black/80 px-3 py-1 rounded backdrop-blur-sm border border-white/10">
                  <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                  <span>REC 8K 60P</span>
                </div>
                <div className="bg-black/80 px-3 py-1 rounded backdrop-blur-sm border border-white/10">
                  <span>100% LANDSCAPE CROP • 102MP SENSOR</span>
                </div>
              </div>
            </motion.div>

            {/* Bottom Status / Zoom Guidance Prompt Banner */}
            <div className="pointer-events-none absolute bottom-4 inset-x-4 z-20 flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#0f172a]/95 backdrop-blur-md border border-[#334155]/70 text-xs font-mono shadow-lg">
              <div className="flex items-center gap-3">
                <Camera className="size-4 text-[#38bdf8] shrink-0" />
                <div>
                  <p className="font-semibold text-white">
                    {activeProgress < 0.2
                      ? "100% LANDSCAPE VIEW — SCROLL DOWN TO ZOOM OUT TO 3D CAMERA"
                      : activeProgress < 0.8
                      ? "ZOOMING OUT INTO 3D MIRRORLESS DISPLAY SCREEN..."
                      : "AURA X1 PRO — MAGNESIUM TITANIUM 3D CAMERA & OLED DISPLAY"}
                  </p>
                  <p className="text-[11px] text-[#94a3b8]">
                    {activeProgress < 0.5
                      ? "Scroll page down to pull back and reveal the 3D mirrorless camera body"
                      : "102MP Quantum BSI Sensor • 3.2\" High-Res OLED Display Screen"}
                  </p>
                </div>
              </div>

              {/* Scroll / Interactive Prompt Indicator */}
              <div className="flex items-center gap-2 text-[#38bdf8] font-semibold shrink-0">
                <span className="hidden sm:inline text-[11px] text-[#94a3b8] font-normal">
                  {activeProgress < 0.9 ? "Scroll to Zoom" : "Full 3D View"}
                </span>
                <ChevronDown className={`size-4 ${activeProgress < 0.9 ? "animate-bounce" : "opacity-40"}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Key Metrics Strip */}
        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
          <div className="p-3 rounded-lg bg-[#0f172a]/70 border border-[#1e293b] backdrop-blur-sm">
            <p className="text-xl sm:text-2xl font-heading font-semibold text-white">102 MP</p>
            <p className="text-[11px] text-[#94a3b8] font-mono">Quantum BSI Sensor</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0f172a]/70 border border-[#1e293b] backdrop-blur-sm">
            <p className="text-xl sm:text-2xl font-heading font-semibold text-white">8K 60P</p>
            <p className="text-[11px] text-[#94a3b8] font-mono">ProRes RAW 16-Bit</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0f172a]/70 border border-[#1e293b] backdrop-blur-sm">
            <p className="text-xl sm:text-2xl font-heading font-semibold text-white">16 Stops</p>
            <p className="text-[11px] text-[#94a3b8] font-mono">Dynamic Latitude</p>
          </div>
          <div className="p-3 rounded-lg bg-[#0f172a]/70 border border-[#1e293b] backdrop-blur-sm">
            <p className="text-xl sm:text-2xl font-heading font-semibold text-white">0.02s</p>
            <p className="text-[11px] text-[#94a3b8] font-mono">Phase-Detect AF</p>
          </div>
        </div>
      </div>
    </section>
  );
}
