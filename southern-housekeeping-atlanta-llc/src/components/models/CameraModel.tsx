import { useMemo, useEffect, useRef } from "react";
import * as THREE from "three";
import { extrudeProfile, finishes, lathe, useParts } from "@/components/kit/codeModel";

type CameraModelProps = {
  color?: string;
  imageUrl?: string;
};

// Canvas-based texture generator for the screen - guaranteed zero CORS failures
function ScreenTexture({ imageUrl }: { imageUrl?: string }) {
  const textureRef = useRef<THREE.CanvasTexture | null>(null);

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 682;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Sky gradient
      const grad = ctx.createLinearGradient(0, 0, 0, 682);
      grad.addColorStop(0, "#0c1e38");
      grad.addColorStop(0.35, "#1e3a8a");
      grad.addColorStop(0.65, "#3b82f6");
      grad.addColorStop(0.85, "#60a5fa");
      grad.addColorStop(1, "#93c5fd");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 682);

      // Sun glow
      const sunGrad = ctx.createRadialGradient(512, 420, 10, 512, 420, 250);
      sunGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      sunGrad.addColorStop(0.3, "rgba(253, 224, 71, 0.6)");
      sunGrad.addColorStop(0.7, "rgba(249, 115, 22, 0.2)");
      sunGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(512, 420, 250, 0, Math.PI * 2);
      ctx.fill();

      // Distant mountain range
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(0, 500);
      ctx.lineTo(140, 380);
      ctx.lineTo(280, 460);
      ctx.lineTo(450, 280);
      ctx.lineTo(600, 420);
      ctx.lineTo(760, 310);
      ctx.lineTo(900, 430);
      ctx.lineTo(1024, 340);
      ctx.lineTo(1024, 682);
      ctx.lineTo(0, 682);
      ctx.closePath();
      ctx.fill();

      // Foreground sharp peaks
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(0, 560);
      ctx.lineTo(220, 390);
      ctx.lineTo(380, 510);
      ctx.lineTo(580, 320);
      ctx.lineTo(720, 470);
      ctx.lineTo(880, 350);
      ctx.lineTo(1024, 480);
      ctx.lineTo(1024, 682);
      ctx.lineTo(0, 682);
      ctx.closePath();
      ctx.fill();

      // Mountain Snow Highlights
      ctx.fillStyle = "rgba(248, 250, 252, 0.75)";
      ctx.beginPath();
      ctx.moveTo(580, 320);
      ctx.lineTo(605, 360);
      ctx.lineTo(560, 360);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(220, 390);
      ctx.lineTo(240, 425);
      ctx.lineTo(205, 425);
      ctx.closePath();
      ctx.fill();

      // Viewfinder HUD grid lines & text overlay directly on canvas
      ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 30, 1024 - 60, 682 - 60);

      // Rule of thirds grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(341, 30); ctx.lineTo(341, 652);
      ctx.moveTo(682, 30); ctx.lineTo(682, 652);
      ctx.moveTo(30, 227); ctx.lineTo(994, 227);
      ctx.moveTo(30, 454); ctx.lineTo(994, 454);
      ctx.stroke();

      // Center crosshair
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(512 - 20, 341); ctx.lineTo(512 + 20, 341);
      ctx.moveTo(512, 341 - 20); ctx.lineTo(512, 341 + 20);
      ctx.stroke();

      // HUD Text
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 24px monospace";
      ctx.fillText("● REC 8K RAW", 50, 75);
      ctx.fillText("AURA 102MP", 1024 - 230, 75);

      ctx.font = "bold 20px monospace";
      ctx.fillStyle = "#f8fafc";
      ctx.fillText("ISO 100  f/1.2  1/8000s  +0.0EV", 50, 640);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    textureRef.current = texture;
  }, [texture]);

  // Attempt async load of external image if provided
  useEffect(() => {
    if (!imageUrl) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = texture?.image;
      if (canvas && canvas instanceof HTMLCanvasElement) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Re-draw light HUD overlay
          ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
          ctx.lineWidth = 3;
          ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

          ctx.fillStyle = "#38bdf8";
          ctx.font = "bold 24px monospace";
          ctx.fillText("● REC 8K RAW", 50, 75);
          ctx.fillText("AURA 102MP", canvas.width - 230, 75);

          texture.needsUpdate = true;
        }
      }
    };
    img.src = imageUrl;
  }, [imageUrl, texture]);

  return (
    <mesh position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]} scale={[-1, 1, 1]}>
      <planeGeometry args={[1.72, 1.12]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

// Dimensions in relative Three.js units (centered at origin)
const BODY_W = 2.4;
const BODY_H = 1.5;
const BODY_D = 0.85;

const cameraBodyShape = () => {
  const s = new THREE.Shape();
  const w = BODY_W / 2;
  const h = BODY_H / 2;
  const r = 0.18;

  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.quadraticCurveTo(w, -h, w, -h + r);
  s.lineTo(w, h - r);
  s.quadraticCurveTo(w, h, w - r, h);
  s.lineTo(-w + r, h);
  s.quadraticCurveTo(-w, h, -w + r, h);
  s.lineTo(-w, h - r);
  s.lineTo(-w, -h + r);
  s.quadraticCurveTo(-w, -h, -w + r, -h);
  return s;
};

const prismShape = () => {
  const s = new THREE.Shape();
  s.moveTo(-0.45, 0);
  s.lineTo(0.45, 0);
  s.lineTo(0.35, 0.42);
  s.quadraticCurveTo(0, 0.48, -0.35, 0.42);
  s.closePath();
  return s;
};

export default function CameraModel({ color = "rgb(18, 22, 30)", imageUrl }: CameraModelProps) {
  const f = useParts(() => finishes(color), [color]);

  const g = useParts(
    () => ({
      body: extrudeProfile(cameraBodyShape(), BODY_D, 0.04),
      prism: extrudeProfile(prismShape(), BODY_D - 0.1, 0.02),
      box: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(1, 1, 1, 48),
      lensMount: lathe([
        [0.68, 0],
        [0.72, 0.08],
        [0.72, 0.15],
        [0.65, 0.18],
      ]),
      lensBarrel1: lathe([
        [0.66, 0],
        [0.66, 0.45],
        [0.68, 0.48],
        [0.68, 0.85],
        [0.64, 0.88],
      ]),
      lensBarrel2: lathe([
        [0.64, 0],
        [0.64, 0.6],
        [0.62, 0.65],
        [0.62, 1.1],
        [0.58, 1.15],
      ]),
      lensGlass: lathe([
        [0, 0],
        [0.3, 0.04],
        [0.55, 0.08],
        [0.58, 0.08],
      ]),
    }),
    []
  );

  return (
    <group name="camera-model" rotation={[0, Math.PI, 0]}>
      {/* Main Body Chassis */}
      <group name="part-body">
        {/* Main chassis */}
        <mesh name="body-main" geometry={g.body} material={f.paint} position={[0, 0, 0]} />

        {/* Viewfinder Prism Hump */}
        <mesh name="prism" geometry={g.prism} material={f.paint} position={[-0.1, BODY_H / 2, 0.02]} />

        {/* Rubber Hand Grip (Front Right) */}
        <mesh
          name="grip"
          geometry={g.box}
          material={f.rubber}
          position={[-0.85, -0.05, 0.28]}
          scale={[0.55, BODY_H - 0.15, 0.42]}
        />

        {/* Hot shoe mount */}
        <mesh
          name="hotshoe"
          geometry={g.box}
          material={f.chrome}
          position={[-0.1, BODY_H / 2 + 0.44, 0]}
          scale={[0.3, 0.06, 0.28]}
        />

        {/* Red Dot Brand Emblem */}
        <mesh
          name="brand-dot"
          geometry={g.cylinder}
          material={f.signal}
          position={[0.75, 0.45, BODY_D / 2 + 0.03]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.1, 0.02, 0.1]}
        />

        {/* Eyepiece Rubber Ring (Back) */}
        <mesh
          name="eyepiece"
          geometry={g.box}
          material={f.rubber}
          position={[-0.1, BODY_H / 2 + 0.2, -BODY_D / 2 - 0.04]}
          scale={[0.36, 0.24, 0.08]}
        />
      </group>

      {/* Lens Assembly */}
      <group name="part-lens" position={[-0.15, -0.05, BODY_D / 2]}>
        {/* Mount Ring */}
        <mesh name="lens-mount" geometry={g.lensMount} material={f.chrome} rotation={[Math.PI / 2, 0, 0]} />

        {/* Main Lens Barrel 1 */}
        <mesh
          name="lens-barrel-1"
          geometry={g.lensBarrel1}
          material={f.alloy}
          position={[0, 0, 0.12]}
          rotation={[Math.PI / 2, 0, 0]}
        />

        {/* Rubber Focus / Zoom Rings */}
        <mesh
          name="rubber-focus-ring"
          geometry={g.cylinder}
          material={f.rubber}
          position={[0, 0, 0.38]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.67, 0.22, 0.67]}
        />
        <mesh
          name="rubber-zoom-ring"
          geometry={g.cylinder}
          material={f.rubber}
          position={[0, 0, 0.72]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.69, 0.25, 0.69]}
        />

        {/* Red Optical Ring */}
        <mesh
          name="red-ring"
          geometry={g.cylinder}
          material={f.signal}
          position={[0, 0, 0.98]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.65, 0.03, 0.65]}
        />

        {/* Secondary Front Barrel */}
        <mesh
          name="lens-barrel-2"
          geometry={g.lensBarrel2}
          material={f.trim}
          position={[0, 0, 0.99]}
          rotation={[Math.PI / 2, 0, 0]}
        />

        {/* Front Lens Glass Element */}
        <mesh
          name="front-glass"
          geometry={g.lensGlass}
          material={f.glass}
          position={[0, 0, 2.1]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </group>

      {/* Top Controls & Dials */}
      <group name="part-dials" position={[0, BODY_H / 2, 0]}>
        {/* Mode Dial Left */}
        <mesh
          name="mode-dial"
          geometry={g.cylinder}
          material={f.chrome}
          position={[0.75, 0.08, -0.05]}
          scale={[0.24, 0.14, 0.24]}
        />

        {/* Shutter Button Assembly */}
        <mesh
          name="shutter-base"
          geometry={g.cylinder}
          material={f.trim}
          position={[-0.82, 0.06, 0.22]}
          scale={[0.18, 0.1, 0.18]}
        />
        <mesh
          name="shutter-button"
          geometry={g.cylinder}
          material={f.chrome}
          position={[-0.82, 0.13, 0.22]}
          scale={[0.13, 0.06, 0.13]}
        />

        {/* Exposure Compensation Dial Right */}
        <mesh
          name="exposure-dial"
          geometry={g.cylinder}
          material={f.chrome}
          position={[-0.55, 0.08, -0.08]}
          scale={[0.2, 0.12, 0.2]}
        />
      </group>

      {/* Back LCD Screen */}
      <group name="part-screen" position={[0, -0.05, -BODY_D / 2 - 0.03]}>
        {/* Screen Outer Bezel */}
        <mesh name="screen-bezel" geometry={g.box} material={f.trim} scale={[1.82, 1.22, 0.05]} />

        {/* Inner LCD Display Area */}
        <ScreenTexture imageUrl={imageUrl} />
      </group>
    </group>
  );
}
