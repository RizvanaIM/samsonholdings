"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  Sparkles,
  RotateCw,
  ArrowUpRight,
  LockOpen,
  Lock,
  Droplets,
} from "lucide-react";
import Reveal from "./Reveal";

interface BottleFormula {
  id: string;
  label: string;
  sublabel: string;
  priceText: string;
  liquidColor: number;
  bubbleColor: number;
  accentHex: string;
}

const BOTTLE_FORMULAS: BottleFormula[] = [
  {
    id: "turbo",
    label: "Turbo Washing Liquid",
    sublabel: "4 L • Araliya Fragrance",
    priceText: "Rs. 1,350.00",
    liquidColor: 0x0284c7,
    bubbleColor: 0x7dd3fc,
    accentHex: "#0284c7",
  },
  {
    id: "dish",
    label: "Dish Wash Liquid",
    sublabel: "4 L • Lemon Concentrate",
    priceText: "Rs. 900.00",
    liquidColor: 0x16a34a,
    bubbleColor: 0x86efac,
    accentHex: "#16a34a",
  },
  {
    id: "hand",
    label: "Anti-Bacterial Hand Wash",
    sublabel: "4 L • Strawberry & Chamomile",
    priceText: "Rs. 950.00",
    liquidColor: 0xdc2626,
    bubbleColor: 0xfca5a5,
    accentHex: "#dc2626",
  },
  {
    id: "tyre",
    label: "Extreme Tyre Shine",
    sublabel: "4 L • Silicone Wet Gloss",
    priceText: "Auto Pro",
    liquidColor: 0xd97706,
    bubbleColor: 0xfde047,
    accentHex: "#d97706",
  },
];

interface Bottle3DShowcaseProps {
  compact?: boolean;
  onBottleOpenChange?: (isOpen: boolean) => void;
}

/**
 * Create a crisp wrap-around Glezol commercial label texture in memory.
 */
function createBottleLabelTexture(formula: BottleFormula): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Rich Navy + Gold Commercial Label Band
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 512);
    bgGrad.addColorStop(0, "#0b1f4b");
    bgGrad.addColorStop(0.5, "#133273");
    bgGrad.addColorStop(1, "#0b1f4b");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Gold top & bottom metallic trim
    ctx.fillStyle = "#c89b3c";
    ctx.fillRect(0, 0, 1024, 24);
    ctx.fillRect(0, 488, 1024, 24);

    // Front White & Gold Badge Area
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(230, 56, 564, 400, 32);
    ctx.fill();

    // Accent strip matching formula color
    ctx.fillStyle = formula.accentHex;
    ctx.fillRect(230, 56, 564, 22);

    // Brand Title "glezol"
    ctx.fillStyle = "#0b1f4b";
    ctx.font = "900 94px Montserrat, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("glezol", 512, 185);

    // Product Name
    ctx.fillStyle = formula.accentHex;
    ctx.font = "800 38px Inter, Arial, sans-serif";
    ctx.fillText(formula.label.toUpperCase(), 512, 255);

    // Sublabel
    ctx.fillStyle = "#475569";
    ctx.font = "600 28px Inter, Arial, sans-serif";
    ctx.fillText(formula.sublabel, 512, 308);

    // Gold 4L Seal Pill
    ctx.fillStyle = "#c89b3c";
    ctx.beginPath();
    ctx.roundRect(382, 345, 260, 62, 31);
    ctx.fill();

    ctx.fillStyle = "#0b1f4b";
    ctx.font = "800 28px monospace";
    ctx.fillText("SAMSON HOLDINGS", 512, 385);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function Bottle3DShowcase({
  compact = false,
  onBottleOpenChange,
}: Bottle3DShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeFormulaIdx, setActiveFormulaIdx] = useState(0);
  const [manualOpen, setManualOpen] = useState<boolean | null>(null);
  const [openPct, setOpenPct] = useState(0);

  // Refs shared with Three.js animation loop
  const formulaRef = useRef(BOTTLE_FORMULAS[0]);
  const manualOpenRef = useRef<boolean | null>(null);
  const liquidMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const labelMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const bubbleMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const dragStateRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotY: 0.3,
    rotX: 0.08,
  });

  // Update formula dynamically without rebuilding the whole 3D WebGL context
  useEffect(() => {
    const f = BOTTLE_FORMULAS[activeFormulaIdx];
    formulaRef.current = f;
    if (liquidMatRef.current) {
      liquidMatRef.current.color.setHex(f.liquidColor);
    }
    if (bubbleMatRef.current) {
      bubbleMatRef.current.color.setHex(f.bubbleColor);
    }
    if (labelMatRef.current) {
      const oldMap = labelMatRef.current.map;
      labelMatRef.current.map = createBottleLabelTexture(f);
      labelMatRef.current.needsUpdate = true;
      oldMap?.dispose();
    }
  }, [activeFormulaIdx]);

  useEffect(() => {
    manualOpenRef.current = manualOpen;
  }, [manualOpen]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const updateSize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 460;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);
    updateSize();

    // Studio Lighting (Crisp White + Warm Gold + Rim Navy)
    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff8e7, 2.5);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const goldLight = new THREE.PointLight(0xc89b3c, 2.6, 18);
    goldLight.position.set(-3.5, 2.5, 4);
    scene.add(goldLight);

    const rimLight = new THREE.DirectionalLight(0x1d4ed8, 1.4);
    rimLight.position.set(-4, -3, -5);
    scene.add(rimLight);

    // Master Bottle Group
    const bottleRoot = new THREE.Group();
    bottleRoot.position.y = -0.35;
    scene.add(bottleRoot);

    // 1. Outer Frosted HDPE Jug Profile via LatheGeometry
    const jugPoints = [
      new THREE.Vector2(0.0, -1.65),
      new THREE.Vector2(1.05, -1.65),
      new THREE.Vector2(1.22, -1.48),
      new THREE.Vector2(1.25, -0.3),
      new THREE.Vector2(1.22, 0.55),
      new THREE.Vector2(0.88, 1.08),
      new THREE.Vector2(0.46, 1.42),
      new THREE.Vector2(0.42, 1.72),
      new THREE.Vector2(0.36, 1.74),
    ];
    const outerGeo = new THREE.LatheGeometry(jugPoints, 48);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.24,
      metalness: 0.05,
      transmission: 0.62,
      transparent: true,
      opacity: 0.52,
      ior: 1.42,
      thickness: 0.4,
    });
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    bottleRoot.add(outerShell);

    // 2. Inner Vivid Liquid Core
    const liquidPoints = [
      new THREE.Vector2(0.0, -1.56),
      new THREE.Vector2(0.98, -1.56),
      new THREE.Vector2(1.13, -1.4),
      new THREE.Vector2(1.14, -0.25),
      new THREE.Vector2(1.11, 0.52),
      new THREE.Vector2(0.82, 0.96),
      new THREE.Vector2(0.0, 0.96),
    ];
    const liquidGeo = new THREE.LatheGeometry(liquidPoints, 40);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: formulaRef.current.liquidColor,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    liquidMatRef.current = liquidMat;
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    bottleRoot.add(liquidMesh);

    // 3. Ergonomic 3D Jug Handle on Right Shoulder
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 1.32, 0),
      new THREE.Vector3(1.48, 1.25, 0),
      new THREE.Vector3(1.56, 0.58, 0),
      new THREE.Vector3(1.2, 0.15, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 28, 0.15, 16, false);
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.3,
      metalness: 0.08,
    });
    const handleMesh = new THREE.Mesh(handleGeo, handleMat);
    bottleRoot.add(handleMesh);

    // 4. Metallic Gold Neck Collar Ring
    const collarGeo = new THREE.CylinderGeometry(0.45, 0.47, 0.12, 36);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc89b3c,
      metalness: 0.88,
      roughness: 0.2,
    });
    const collarMesh = new THREE.Mesh(collarGeo, goldMat);
    collarMesh.position.y = 1.44;
    bottleRoot.add(collarMesh);

    // 5. Wrap-Around Glezol Commercial Label
    const labelGeo = new THREE.CylinderGeometry(
      1.265,
      1.275,
      1.32,
      48,
      1,
      true,
      -Math.PI * 0.72,
      Math.PI * 1.44
    );
    const labelMat = new THREE.MeshStandardMaterial({
      map: createBottleLabelTexture(formulaRef.current),
      roughness: 0.32,
      metalness: 0.15,
    });
    labelMatRef.current = labelMat;
    const labelMesh = new THREE.Mesh(labelGeo, labelMat);
    labelMesh.position.y = -0.35;
    labelMesh.rotation.y = Math.PI * 0.02;
    bottleRoot.add(labelMesh);

    // 6. Twisting & Lifting 3D Screw Cap Group
    const capGroup = new THREE.Group();
    const capBaseY = 1.76;
    capGroup.position.y = capBaseY;

    const capMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626, // Signature Glezol Red Cap
      roughness: 0.28,
      metalness: 0.15,
    });
    const capBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.48, 0.42, 36),
      capMat
    );
    const capTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.47, 0.06, 36),
      capMat
    );
    capTop.position.y = 0.23;

    // Gold top seal accent
    const capGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.44, 0.025, 12, 36),
      goldMat
    );
    capGoldRing.rotation.x = Math.PI / 2;
    capGoldRing.position.y = -0.19;

    capGroup.add(capBody, capTop, capGoldRing);

    // Ribbed cap ridges
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.34, 0.04),
        capMat
      );
      rib.position.set(Math.cos(angle) * 0.47, 0, Math.sin(angle) * 0.47);
      rib.rotation.y = -angle;
      capGroup.add(rib);
    }
    bottleRoot.add(capGroup);

    // 7. Rising 3D Effervescent Bubbles & Gold Sparkles (appear as cap opens)
    const bubbleGroup = new THREE.Group();
    bottleRoot.add(bubbleGroup);

    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: formulaRef.current.bubbleColor,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.5,
      transparent: true,
      opacity: 0.85,
    });
    bubbleMatRef.current = bubbleMat;

    interface BubbleParticle {
      mesh: THREE.Mesh;
      speed: number;
      radius: number;
      angle: number;
      offset: number;
    }
    const bubbles: BubbleParticle[] = [];
    for (let i = 0; i < 22; i++) {
      const size = 0.045 + (i % 4) * 0.025;
      const isGold = i % 4 === 0;
      const mesh = new THREE.Mesh(
        isGold
          ? new THREE.OctahedronGeometry(size, 0)
          : new THREE.SphereGeometry(size, 16, 16),
        isGold ? goldMat : bubbleMat
      );
      bubbleGroup.add(mesh);
      bubbles.push({
        mesh,
        speed: 0.7 + (i % 5) * 0.25,
        radius: 0.12 + (i % 6) * 0.14,
        angle: i * 0.9,
        offset: i / 22,
      });
    }

    // 8. Pedestal Gold Ring Shadow
    const pedestalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.035, 16, 72),
      goldMat
    );
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -1.78;
    bottleRoot.add(pedestalRing);

    // Track scroll progress across this component for automatic cap unscrewing!
    let scrollOpenTarget = 0;
    let currentOpen = 0;
    let lastReportedPct = -1;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Maps section entering middle of viewport -> 0 to 1
      const progress = (vh * 0.78 - rect.top) / (vh * 0.55);
      scrollOpenTarget = Math.max(0, Math.min(1, progress));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateSize);
    handleScroll();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      const targetOpen =
        manualOpenRef.current !== null
          ? manualOpenRef.current
            ? 1
            : 0
          : scrollOpenTarget;

      currentOpen += (targetOpen - currentOpen) * 0.08;

      const pct = Math.round(currentOpen * 100);
      if (pct !== lastReportedPct) {
        lastReportedPct = pct;
        setOpenPct(pct);
        if (onBottleOpenChange) {
          onBottleOpenChange(pct >= 55);
        }
      }

      // Auto-spin gently unless user is dragging
      if (!dragStateRef.current.dragging) {
        dragStateRef.current.rotY += 0.006;
      }

      bottleRoot.rotation.y =
        dragStateRef.current.rotY + currentOpen * 0.45;
      bottleRoot.rotation.x =
        dragStateRef.current.rotX + Math.sin(t * 1.1) * 0.03;
      bottleRoot.position.y = -0.35 + Math.sin(t * 1.4) * 0.07;

      // Twist & Lift the 3D Cap!
      capGroup.position.y = capBaseY + currentOpen * 1.12;
      capGroup.rotation.y = currentOpen * Math.PI * 4.5;
      capGroup.rotation.z = currentOpen * 0.16;

      // Animate rising bubbles & gold sparkles from the open neck!
      bubbles.forEach((b) => {
        const life = (t * b.speed * 0.45 + b.offset) % 1;
        const scale = currentOpen * Math.sin(life * Math.PI);
        b.mesh.scale.setScalar(Math.max(0.001, scale));
        b.mesh.position.y = 1.65 + life * 2.1;
        b.mesh.position.x =
          Math.cos(t * 1.6 + b.angle) * b.radius * (0.4 + life);
        b.mesh.position.z =
          Math.sin(t * 1.6 + b.angle) * b.radius * (0.4 + life);
        b.mesh.rotation.y = t * 2;
      });

      pedestalRing.rotation.z = t * 0.35;

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateSize);
      outerGeo.dispose();
      outerMat.dispose();
      liquidGeo.dispose();
      liquidMat.dispose();
      handleGeo.dispose();
      handleMat.dispose();
      collarGeo.dispose();
      goldMat.dispose();
      labelGeo.dispose();
      labelMat.map?.dispose();
      labelMat.dispose();
      capMat.dispose();
      bubbleMat.dispose();
      renderer?.dispose();
    };
  }, [onBottleOpenChange]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStateRef.current.dragging = true;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.rotY += dx * 0.012;
    dragStateRef.current.rotX = Math.max(
      -0.45,
      Math.min(0.45, dragStateRef.current.rotX + dy * 0.008)
    );
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragStateRef.current.dragging = false;
  };

  const activeFormula = BOTTLE_FORMULAS[activeFormulaIdx];

  return (
    <section
      className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 ${
        compact ? "py-10" : "py-16"
      }`}
    >
      <Reveal>
        <div className="commercial-card overflow-hidden rounded-3xl border-2 border-[#C89B3C]/50 bg-gradient-to-br from-white via-slate-50/90 to-[#FBF7EC] p-6 shadow-2xl shadow-[#0B1F4B]/10 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Interactive 3D WebGL Bottle Stage */}
            <div className="lg:col-span-6">
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="relative h-[380px] w-full cursor-grab touch-none overflow-hidden rounded-2xl border border-[#0B1F4B]/10 bg-[radial-gradient(circle_at_50%_45%,#ffffff,#f1f5f9_75%)] active:cursor-grabbing sm:h-[450px]"
              >
                <canvas ref={canvasRef} className="h-full w-full" />

                {/* Top Overlay Status Pill */}
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-[#0B1F4B]/15 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-bold text-[#0B1F4B] shadow-sm backdrop-blur-md">
                  <RotateCw className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>DRAG TO SPIN 360°</span>
                </div>

                {/* Live Cap Open Progress Indicator */}
                <div className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#0B1F4B] px-3 py-1.5 font-mono text-[11px] font-bold text-[#E8C56E] shadow-sm">
                  SEAL: {openPct >= 60 ? "OPENED" : `${openPct}%`}
                </div>

                {/* Bottom Formula Floating Bar */}
                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md">
                  <div>
                    <p className="text-xs font-extrabold text-[#0B1F4B]">
                      {activeFormula.label}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {activeFormula.sublabel}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-[#C89B3C]">
                    {activeFormula.priceText}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Controls & Commercial Narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#C89B3C]/10 px-4 py-1.5 font-mono text-xs font-bold text-[#0B1F4B]">
                <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" />
                INTERACTIVE 3D PRODUCT STAGE
              </div>

              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
                EXPERIENCE GLEZOL IN{" "}
                <span className="text-[#C89B3C]">REAL-TIME 3D.</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Scroll down to watch the{" "}
                <strong className="text-[#0B1F4B]">
                  3D Glezol 4L bottle unseal and release micro-bubbles
                </strong>{" "}
                automatically, or grab and spin the jug 360° and switch between
                our flagship formulations below.
              </p>

              {/* Formula Selector Buttons */}
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[11px] font-bold tracking-wider text-[#0B1F4B] uppercase">
                  Switch 3D Bottle Formula
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {BOTTLE_FORMULAS.map((f, idx) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFormulaIdx(idx)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        idx === activeFormulaIdx
                          ? "border-[#C89B3C] bg-[#0B1F4B] text-white shadow-md"
                          : "border-slate-200 bg-white text-[#0B1F4B] hover:border-[#C89B3C]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white"
                        style={{ backgroundColor: f.accentHex }}
                      />
                      <span className="truncate text-xs font-bold">
                        {f.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Manual Cap Open / Close + Store CTA */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setManualOpen((prev) =>
                      prev === null ? openPct < 50 : !prev
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C89B3C] to-[#E5BE67] px-6 py-3 text-xs font-extrabold text-[#0B1F4B] shadow-md transition hover:scale-[1.03] sm:text-sm"
                >
                  {openPct >= 55 ? (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>Close 3D Bottle Cap</span>
                    </>
                  ) : (
                    <>
                      <LockOpen className="h-4 w-4" />
                      <span>Open Cap &amp; Release Bubbles</span>
                    </>
                  )}
                </button>

                {manualOpen !== null && (
                  <button
                    type="button"
                    onClick={() => setManualOpen(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#0B1F4B] hover:border-[#C89B3C]"
                  >
                    <Droplets className="h-3.5 w-3.5 text-[#C89B3C]" />
                    <span>Sync With Scroll</span>
                  </button>
                )}

                {!compact && (
                  <Link
                    href="/glezol"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#133273] sm:text-sm"
                  >
                    <span>Order on Glezol Store</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E8C56E]" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
