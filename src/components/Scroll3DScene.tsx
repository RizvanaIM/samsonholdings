"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Scroll3DSceneProps {
  variant?: "samson" | "glezol";
}

/**
 * Scroll3DScene
 * Continuous scroll-driven 3D WebGL background stage.
 * Renders floating Navy & Metallic Gold 3D gyro-rings, faceted crystals,
 * and translucent clean-tech spheres that smoothly orbit and travel across
 * the viewport as the user scrolls down the page.
 */
export default function Scroll3DScene({ variant = "samson" }: Scroll3DSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    // Studio Commercial Lighting (White + Gold + Navy)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.DirectionalLight(0xf6d37a, 2.4);
    goldKeyLight.position.set(8, 10, 8);
    scene.add(goldKeyLight);

    const navyRimLight = new THREE.DirectionalLight(0x1e40af, 1.6);
    navyRimLight.position.set(-8, -6, 6);
    scene.add(navyRimLight);

    // Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc89b3c,
      metalness: 0.85,
      roughness: 0.22,
    });

    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x0b1f4b,
      metalness: 0.55,
      roughness: 0.28,
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: variant === "glezol" ? 0xbae6fd : 0xe2e8f0,
      metalness: 0.1,
      roughness: 0.12,
      transmission: 0.55,
      transparent: true,
      opacity: 0.72,
    });

    // 1. Main Hero Gyroscopic Sculpture (Right side -> travels gently on scroll)
    const gyroGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.055, 24, 96),
      goldMat
    );
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.045, 24, 96),
      navyMat
    );
    innerRing.rotation.x = Math.PI / 3;
    const coreGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      goldMat
    );
    gyroGroup.add(outerRing, innerRing, coreGem);
    gyroGroup.position.set(4.5, 1.1, -2);
    scene.add(gyroGroup);

    // 2. Secondary Left Floating Sculpture
    const leftGroup = new THREE.Group();
    const leftTorus = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.04, 20, 72),
      navyMat
    );
    const leftCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.46, 0),
      pearlMat
    );
    leftGroup.add(leftTorus, leftCore);
    leftGroup.position.set(-5.2, -2.0, -3.5);
    scene.add(leftGroup);

    // 3. Floating 3D Spheres & Gold Micro-Prisms distributed across depth
    interface FloatNode {
      mesh: THREE.Mesh;
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
      phase: number;
    }

    const floatNodes: FloatNode[] = [];
    const positions = [
      [-4.2, 2.8, -2.5],
      [5.4, -2.6, -3.2],
      [1.2, -3.4, -4.5],
      [-2.5, -0.5, -5.0],
      [3.1, 3.6, -4.0],
      [-5.8, 0.6, -4.2],
      [0.4, 2.2, -6.0],
    ];

    positions.forEach(([x, y, z], i) => {
      const geo =
        i % 3 === 0
          ? new THREE.SphereGeometry(0.28 + (i % 2) * 0.14, 24, 24)
          : i % 3 === 1
            ? new THREE.OctahedronGeometry(0.26, 0)
            : new THREE.TorusGeometry(0.24, 0.06, 16, 40);

      const mat = i % 2 === 0 ? pearlMat : goldMat;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      floatNodes.push({
        mesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        speed: 0.6 + i * 0.12,
        phase: i * 1.1,
      });
    });

    // Smooth scroll & pointer targets
    let targetScroll = 0;
    let currentScroll = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollPct(Math.round(targetScroll * 100));
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      currentScroll += (targetScroll - currentScroll) * 0.06;

      // Scroll-driven sculptural choreography
      gyroGroup.position.x = 4.6 - Math.sin(currentScroll * Math.PI * 1.5) * 3.4;
      gyroGroup.position.y = 1.1 - currentScroll * 2.4 + Math.sin(t * 0.8) * 0.25;
      gyroGroup.rotation.x = currentScroll * Math.PI * 2 + pointerY * 0.25;
      gyroGroup.rotation.y = t * 0.35 + currentScroll * Math.PI * 3 + pointerX * 0.3;

      outerRing.rotation.z = t * 0.4;
      innerRing.rotation.y = -t * 0.55;
      coreGem.rotation.y = t * 0.8;
      coreGem.rotation.x = t * 0.5;

      leftGroup.position.x = -5.0 + Math.sin(currentScroll * Math.PI) * 2.2;
      leftGroup.position.y = -1.8 + currentScroll * 3.2 + Math.cos(t * 0.7) * 0.25;
      leftGroup.rotation.x = -currentScroll * Math.PI * 2;
      leftGroup.rotation.y = t * 0.3 + currentScroll * 2.5;

      // Parallax floating spheres & crystals
      floatNodes.forEach((node) => {
        node.mesh.position.y =
          node.baseY +
          Math.sin(t * node.speed + node.phase) * 0.35 +
          (currentScroll - 0.5) * 3.2;
        node.mesh.position.x =
          node.baseX +
          Math.cos(t * 0.4 + node.phase) * 0.2 +
          pointerX * 0.35;
        node.mesh.rotation.x = t * 0.5 + currentScroll * 4;
        node.mesh.rotation.y = t * 0.7 + currentScroll * 3;
      });

      camera.position.x += (pointerX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.35 - camera.position.y) * 0.04;

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer?.dispose();
    };
  }, [variant]);

  return (
    <>
      {/* Continuous 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-85"
      />

      {/* Sleek Top Gold Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-[#0B1F4B] via-[#C89B3C] to-[#E8C56E] transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />
    </>
  );
}
