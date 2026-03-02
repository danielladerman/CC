# 02ai Website Rebuild — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild the 02ai website from a static HTML landing page into a Next.js multi-page site with guides system, homepage, and services page — keeping the existing visual DNA.

**Architecture:** Next.js App Router with static generation (SSG) for guide pages. MDX for guide authoring. Tailwind CSS for styling, porting the existing CSS custom properties as Tailwind theme extensions. Three.js particle sphere ported as a React client component. Deployed to Vercel.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 4, MDX (next-mdx-remote), Three.js 0.162, TypeScript

**Reference files (existing site being ported):**
- `/Users/danielladerman/Desktop/secondbrain/projects/ai-transformation/landing-page-v5/index.html`
- `/Users/danielladerman/Desktop/secondbrain/projects/ai-transformation/landing-page-v5/style.css`
- `/Users/danielladerman/Desktop/secondbrain/projects/ai-transformation/landing-page-v5/script.js`

---

### Task 1: Initialize Next.js Project

**Files:**
- Create: `website/` (new Next.js project, replaces symlink)

**Step 1: Remove the symlink**

```bash
cd /Users/danielladerman/Desktop/CC
rm website
```

**Step 2: Create Next.js project**

```bash
cd /Users/danielladerman/Desktop/CC
npx create-next-app@latest website --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --no-turbopack
```

When prompted, accept defaults. This creates the project with App Router and Tailwind CSS.

**Step 3: Install additional dependencies**

```bash
cd /Users/danielladerman/Desktop/CC/website
npm install three @types/three next-mdx-remote gray-matter
```

**Step 4: Verify it runs**

```bash
npm run dev
```

Expected: Next.js dev server starts on localhost:3000, shows default page.

**Step 5: Commit**

```bash
cd /Users/danielladerman/Desktop/CC
git add website/
git commit -m "feat: initialize Next.js project for 02ai website rebuild"
```

---

### Task 2: Set Up Design System (Tailwind Theme + Global Styles)

**Files:**
- Modify: `website/tailwind.config.ts`
- Modify: `website/app/globals.css`
- Modify: `website/app/layout.tsx`

**Step 1: Configure Tailwind theme**

Replace `website/tailwind.config.ts` with:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0a0a0a",
          white: "#ffffff",
          "off-white": "#fbfbfd",
          "gray-50": "#f5f5f7",
          "gray-100": "#e8e8ed",
          "gray-200": "#d2d2d7",
          "gray-400": "#86868b",
          "gray-600": "#6e6e73",
          "gray-800": "#1d1d1f",
        },
        accent: {
          DEFAULT: "#2563eb",
          hover: "#1d4ed8",
          light: "#60a5fa",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        brand: "20px",
        "brand-sm": "12px",
        "brand-xs": "8px",
      },
      maxWidth: {
        site: "1120px",
        narrow: "720px",
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 2: Set up global styles**

Replace `website/app/globals.css` with:

```css
@import "tailwindcss";

/* ── Fonts ── */
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@200;300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');

/* ── CSS Custom Properties (legacy compat from v5) ── */
:root {
  --accent-glow: rgba(37, 99, 235, 0.12);
  --accent-glow-strong: rgba(37, 99, 235, 0.25);
  --ease: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
}

/* ── Base ── */
html { scroll-behavior: smooth; }

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

::selection { background: #2563eb; color: white; }

/* ── Scroll-triggered animations ── */
.anim {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out);
  transition-delay: var(--d, 0s);
}

.anim.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Glass card (reused on services page) ── */
.glass-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  padding: 36px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: all 0.4s var(--ease);
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-4px);
}
```

**Step 3: Configure root layout with fonts**

Replace `website/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "02ai — Learn AI. Build Leverage.",
  description:
    "Practical AI literacy for everyone. Learn how to use AI (especially Claude + Claude Code) as leverage so you don't get left behind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-brand-white text-brand-gray-800 leading-relaxed">
        {children}
      </body>
    </html>
  );
}
```

**Step 4: Verify dev server still runs**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: Blank page with correct fonts loading. No errors.

**Step 5: Commit**

```bash
git add website/tailwind.config.ts website/app/globals.css website/app/layout.tsx
git commit -m "feat: set up design system — Tailwind theme, fonts, global styles"
```

---

### Task 3: Build Nav Component

**Files:**
- Create: `website/components/Nav.tsx`
- Modify: `website/app/layout.tsx` (add Nav)

**Step 1: Create Nav component**

Create `website/components/Nav.tsx`:

```tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] backdrop-blur-[20px] backdrop-saturate-[180%] border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/88 border-brand-gray-100"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-site mx-auto px-8 flex items-center justify-between h-[52px]">
        <Link
          href="/"
          className={`font-display text-[1.05rem] font-bold tracking-tight no-underline transition-colors duration-300 ${
            scrolled ? "text-brand-gray-800" : "text-white/90"
          }`}
        >
          02ai<span className={scrolled ? "text-accent" : "text-[#3388ff]"}>.</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          <Link
            href="/guides"
            className={`text-[0.82rem] font-medium no-underline transition-colors duration-200 ${
              scrolled
                ? "text-brand-gray-600 hover:text-brand-gray-800"
                : "text-white/60 hover:text-white/95"
            }`}
          >
            Guides
          </Link>
          <Link
            href="/services"
            className={`text-[0.82rem] font-medium no-underline transition-colors duration-200 ${
              scrolled
                ? "text-brand-gray-600 hover:text-brand-gray-800"
                : "text-white/60 hover:text-white/95"
            }`}
          >
            Services
          </Link>
          <a
            href="#instagram"
            className="bg-accent hover:bg-accent-hover text-white text-[0.82rem] font-semibold px-[18px] py-[7px] rounded-full transition-all duration-200 hover:scale-[1.03] no-underline"
          >
            Follow on Instagram
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] bg-none border-none cursor-pointer p-[6px]"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[1.5px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-brand-gray-800" : "bg-white/80"
            } ${menuOpen ? "rotate-45 translate-y-[3.25px]" : ""}`}
          />
          <span
            className={`block w-5 h-[1.5px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-brand-gray-800" : "bg-white/80"
            } ${menuOpen ? "-rotate-45 -translate-y-[3.25px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/97 backdrop-blur-[20px] border-b border-brand-gray-100 px-8 py-6 flex flex-col gap-4">
          <Link
            href="/guides"
            onClick={() => setMenuOpen(false)}
            className="text-[0.82rem] font-medium text-brand-gray-600 no-underline"
          >
            Guides
          </Link>
          <Link
            href="/services"
            onClick={() => setMenuOpen(false)}
            className="text-[0.82rem] font-medium text-brand-gray-600 no-underline"
          >
            Services
          </Link>
          <a
            href="#instagram"
            className="bg-accent text-white text-[0.82rem] font-semibold px-[18px] py-[7px] rounded-full text-center no-underline"
          >
            Follow on Instagram
          </a>
        </div>
      )}
    </nav>
  );
}
```

**Step 2: Add Nav to layout**

Update `website/app/layout.tsx` to import and render `<Nav />` inside `<body>` above `{children}`.

**Step 3: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: Nav renders at top of page, scrolls to solid background, mobile hamburger works.

**Step 4: Commit**

```bash
git add website/components/Nav.tsx website/app/layout.tsx
git commit -m "feat: add Nav component with scroll effect and mobile menu"
```

---

### Task 4: Build Footer Component

**Files:**
- Create: `website/components/Footer.tsx`
- Modify: `website/app/layout.tsx` (add Footer)

**Step 1: Create Footer component**

Create `website/components/Footer.tsx`:

```tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-brand-gray-100 py-12 px-8">
      <div className="max-w-site mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-9">
          <div>
            <Link
              href="/"
              className="font-display text-[1.05rem] font-bold tracking-tight text-brand-gray-800 no-underline"
            >
              02ai<span className="text-accent">.</span>
            </Link>
            <p className="text-[0.82rem] text-brand-gray-400 mt-1">
              Practical AI literacy for everyone.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/guides"
              className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200"
            >
              Guides
            </Link>
            <Link
              href="/services"
              className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200"
            >
              Services
            </Link>
            <a
              href="#instagram"
              className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200"
            >
              Instagram
            </a>
            <a
              href="#tiktok"
              className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200"
            >
              TikTok
            </a>
            <a
              href="#youtube"
              className="text-[0.82rem] font-medium text-brand-gray-400 hover:text-brand-gray-800 no-underline transition-colors duration-200"
            >
              YouTube
            </a>
          </div>
        </div>
        <div className="pt-5 border-t border-brand-gray-50">
          <p className="text-[0.72rem] text-brand-gray-200">
            &copy; {new Date().getFullYear()} 02ai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Add Footer to layout**

Update `website/app/layout.tsx` to import and render `<Footer />` inside `<body>` below `{children}`.

**Step 3: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: Footer visible at bottom, links render, copyright year correct.

**Step 4: Commit**

```bash
git add website/components/Footer.tsx website/app/layout.tsx
git commit -m "feat: add Footer component with social links"
```

---

### Task 5: Port Three.js HeroSphere as Client Component

**Files:**
- Create: `website/components/HeroSphere.tsx`

This is the most complex component. Port the full Three.js sphere from the existing site's `<script type="module">` block into a React component.

**Step 1: Create HeroSphere component**

Create `website/components/HeroSphere.tsx`. This must be a `"use client"` component. The full Three.js code from the existing `index.html` (lines 378-688) should be ported into a `useEffect` hook:

```tsx
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

const CONFIG = {
  particleCount: 45000,
  sphereRadius: 3.2,
  particleSize: 0.228,
  particleOpacity: 0.18,
  interactionRadius: 2,
  pullStrength: 0.15,
  returnSpeed: 0.012,
  rotationSpeed: 0.0003,
  damping: 0.96,
  bloomStrength: 0.7,
  bloomRadius: 0.5,
  color1: "#3388ff",
  color2: "#88ccff",
  pulseIntensity: 0.3,
  pulseRipples: 1.5,
  pulseSpeed: 2,
  pulseDecay: 0.985,
};

function fibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const idx = i * 3;
    positions[idx] = Math.cos(theta) * r * radius;
    positions[idx + 1] = y * radius;
    positions[idx + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

export default function HeroSphere() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060a18, 0.08);

    const camera = new THREE.PerspectiveCamera(55, rect.width / rect.height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(rect.width, rect.height),
      CONFIG.bloomStrength,
      CONFIG.bloomRadius,
      0.15
    );
    composer.addPass(bloomPass);

    // Particles
    const count = CONFIG.particleCount;
    const basePositions = fibonacciSphere(count, CONFIG.sphereRadius);
    const currentPositions = new Float32Array(basePositions);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);

    const sizeRandom = CONFIG.particleSize * 0.6;
    for (let i = 0; i < count; i++) {
      sizes[i] = CONFIG.particleSize + Math.random() * sizeRandom;
      alphas[i] = CONFIG.particleOpacity * 0.6 + Math.random() * CONFIG.particleOpacity * 0.4;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uPulse: { value: 0 },
        uPulseIntensity: { value: CONFIG.pulseIntensity },
        uPulseRipples: { value: CONFIG.pulseRipples },
        uPulseSpeed: { value: CONFIG.pulseSpeed },
        uColor1: { value: new THREE.Color(CONFIG.color1) },
        uColor2: { value: new THREE.Color(CONFIG.color2) },
        uSizeMul: { value: 180.0 },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uPulse;
        uniform float uPulseIntensity;
        uniform float uPulseRipples;
        uniform float uPulseSpeed;
        uniform float uSizeMul;
        varying float vAlpha;
        varying float vDist;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = length(position);
          vDist = dist;
          vAlpha = aAlpha;
          float pulse = 1.0 + uPulse * uPulseIntensity * sin(dist * uPulseRipples - uTime * uPulseSpeed);
          gl_PointSize = aSize * uSizeMul * uPixelRatio * pulse / -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform float uTime;
        varying float vAlpha;
        varying float vDist;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          float strength = 1.0 - smoothstep(0.0, 0.5, d);
          strength = pow(strength, 1.5);
          float normalDist = clamp(vDist / 4.5, 0.0, 1.0);
          vec3 color = mix(uColor2, uColor1, normalDist);
          if (vDist > 3.5) {
            color = mix(color, uColor2, (vDist - 3.5) * 0.5);
          }
          gl_FragColor = vec4(color, strength * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Inner glow sphere
    const glowGeo = new THREE.SphereGeometry(CONFIG.sphereRadius * 0.92, 32, 32);
    const glowColor = new THREE.Color(CONFIG.color1).multiplyScalar(0.4);
    const glowMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: glowColor },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
          gl_FragColor = vec4(uColor, intensity * 0.15);
        }
      `,
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glowSphere = new THREE.Mesh(glowGeo, glowMat);
    scene.add(glowSphere);

    // Mouse interaction
    const mouse = new THREE.Vector2(9999, 9999);
    const raycaster = new THREE.Raycaster();
    const interactionSphere = new THREE.Sphere(
      new THREE.Vector3(0, 0, 0),
      CONFIG.sphereRadius * 1.3
    );
    let pulseValue = 0;
    let targetRotationY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const r = container.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    };

    const onMouseLeave = () => mouse.set(9999, 9999);
    const onClick = () => { pulseValue = 1.0; };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      const r = container.getBoundingClientRect();
      mouse.x = ((touch.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -((touch.clientY - r.top) / r.height) * 2 + 1;
    };

    const onTouchStart = (e: TouchEvent) => {
      onTouchMove(e);
      pulseValue = 1.0;
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);
    container.addEventListener("click", onClick);
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchstart", onTouchStart, { passive: true });

    // Interaction point helper
    function getInteractionPoint() {
      raycaster.setFromCamera(mouse, camera);
      const target = new THREE.Vector3();
      return raycaster.ray.intersectSphere(interactionSphere, target) ? target : null;
    }

    // Animation loop
    const clock = new THREE.Clock();
    const tempVec = new THREE.Vector3();
    let animationId: number;

    function animate() {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      targetRotationY += CONFIG.rotationSpeed;
      particles.rotation.y += (targetRotationY - particles.rotation.y) * 0.05;
      glowSphere.rotation.copy(particles.rotation);

      const interactionPoint = getInteractionPoint();
      let localPoint: THREE.Vector3 | null = null;
      if (interactionPoint) {
        localPoint = particles.worldToLocal(interactionPoint.clone());
      }

      const pos = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        tempVec.set(pos[idx], pos[idx + 1], pos[idx + 2]);

        if (localPoint) {
          const dist = tempVec.distanceTo(localPoint);
          if (dist < CONFIG.interactionRadius) {
            const force = 1 - dist / CONFIG.interactionRadius;
            const pull = force * force * CONFIG.pullStrength;
            const dx = localPoint.x - tempVec.x;
            const dy = localPoint.y - tempVec.y;
            const dz = localPoint.z - tempVec.z;
            const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
            velocities[idx] += (dx / len) * pull;
            velocities[idx + 1] += (dy / len) * pull;
            velocities[idx + 2] += (dz / len) * pull;
          }
        }

        velocities[idx] += (basePositions[idx] - pos[idx]) * CONFIG.returnSpeed;
        velocities[idx + 1] += (basePositions[idx + 1] - pos[idx + 1]) * CONFIG.returnSpeed;
        velocities[idx + 2] += (basePositions[idx + 2] - pos[idx + 2]) * CONFIG.returnSpeed;

        velocities[idx] *= CONFIG.damping;
        velocities[idx + 1] *= CONFIG.damping;
        velocities[idx + 2] *= CONFIG.damping;

        pos[idx] += velocities[idx];
        pos[idx + 1] += velocities[idx + 1];
        pos[idx + 2] += velocities[idx + 2];
      }
      geometry.attributes.position.needsUpdate = true;

      pulseValue *= CONFIG.pulseDecay;
      material.uniforms.uTime.value = elapsed;
      material.uniforms.uPulse.value = pulseValue;
      glowMat.uniforms.uTime.value = elapsed;

      composer.render();
    }

    animate();

    // Resize
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      composer.setSize(width, height);
      material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    });
    ro.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      ro.disconnect();
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
      container.removeEventListener("click", onClick);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden"
    />
  );
}
```

**Step 2: Verify Three.js types work**

Check that `three/addons/postprocessing/*` imports resolve. If TypeScript errors occur, create `website/types/three.d.ts`:

```typescript
declare module "three/addons/postprocessing/EffectComposer.js" {
  export { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
}
declare module "three/addons/postprocessing/RenderPass.js" {
  export { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
}
declare module "three/addons/postprocessing/UnrealBloomPass.js" {
  export { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
}
```

Note: The imports may need to be `three/examples/jsm/postprocessing/...` instead of `three/addons/...` in the npm package context. Adjust based on what resolves.

**Step 3: Commit**

```bash
git add website/components/HeroSphere.tsx
git commit -m "feat: port Three.js particle sphere as React client component"
```

---

### Task 6: Build Homepage

**Files:**
- Modify: `website/app/page.tsx`
- Create: `website/components/GuideCard.tsx`

**Step 1: Create GuideCard component**

Create `website/components/GuideCard.tsx`:

```tsx
import Link from "next/link";

interface GuideCardProps {
  title: string;
  slug: string;
  pillar: string;
  tldr: string;
  date: string;
}

const pillarLabels: Record<string, string> = {
  "start-here": "Start Here",
  "ai-that-works": "AI That Works",
  "prompts": "Prompts",
  "safety": "Safety",
  "real-examples": "Real Examples",
};

export default function GuideCard({ title, slug, pillar, tldr, date }: GuideCardProps) {
  return (
    <Link
      href={`/guides/${slug}`}
      className="block border border-brand-gray-100 rounded-brand p-8 no-underline transition-all duration-400 hover:border-brand-gray-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent">
        {pillarLabels[pillar] || pillar}
      </span>
      <h3 className="font-display text-[1.1rem] font-semibold tracking-tight text-brand-gray-800 mt-2 mb-2">
        {title}
      </h3>
      <p className="text-[0.84rem] text-brand-gray-600 leading-relaxed line-clamp-2">
        {tldr}
      </p>
    </Link>
  );
}
```

**Step 2: Build the homepage**

Replace `website/app/page.tsx` with:

```tsx
import Link from "next/link";
import HeroSphere from "@/components/HeroSphere";
import GuideCard from "@/components/GuideCard";
import { getLatestGuides } from "@/lib/guides";

const pillars = [
  { id: "start-here", label: "Start Here", description: "Beginner setup + your first win" },
  { id: "ai-that-works", label: "AI That Works", description: "Workflows, delegation, task automation" },
  { id: "prompts", label: "Prompts", description: "Templates that actually work" },
  { id: "safety", label: "Safety", description: "Permissions, secrets, reliability" },
  { id: "real-examples", label: "Real Examples", description: "Work, business, build, life admin" },
];

export default async function Home() {
  const latestGuides = await getLatestGuides(3);

  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-8 py-[140px] pb-20 overflow-hidden bg-[#060a18]">
        <HeroSphere />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-brand-white z-[3] pointer-events-none" />

        <div className="relative z-[2] max-w-[800px]">
          <p className="font-display text-[0.82rem] font-medium text-[#88ccff] tracking-wide mb-8">
            Practical AI literacy for everyone
          </p>
          <h1 className="font-display leading-none mb-8 flex flex-col items-center gap-1">
            <span className="text-[clamp(2.8rem,7vw,5.5rem)] font-extralight text-white/30 tracking-tight">
              Learn AI.
            </span>
            <span className="text-[clamp(1rem,2vw,1.3rem)] font-normal text-white/45 tracking-[0.2em] uppercase my-2">
              Build
            </span>
            <span className="text-[clamp(4rem,10vw,8rem)] font-extrabold tracking-tighter bg-gradient-to-br from-white via-[#3388ff] to-[#88ccff] bg-clip-text text-transparent">
              leverage.
            </span>
          </h1>
          <p className="text-[clamp(0.95rem,1.5vw,1.12rem)] text-white/55 leading-[1.75] max-w-[520px] mx-auto mb-10">
            You won&rsquo;t be replaced by AI. You&rsquo;ll be replaced by someone who uses it.
            Don&rsquo;t get left behind.
          </p>
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <a
              href="#instagram"
              className="bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_24px_rgba(51,136,255,0.35)] no-underline"
            >
              Follow on Instagram
            </a>
            <Link
              href="/guides"
              className="text-white/70 hover:text-white text-[0.88rem] font-semibold px-2 py-3.5 transition-all duration-300 no-underline"
            >
              Read the Guides &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── Mission Strip ── */}
      <section className="py-20 border-b border-brand-gray-100 text-center px-8">
        <div className="max-w-narrow mx-auto">
          <p className="font-display text-[clamp(1.2rem,2.5vw,1.6rem)] font-semibold text-brand-gray-800 tracking-tight leading-snug">
            Practical AI literacy for everyone.
            <span className="text-brand-gray-400"> Not hype. Not fear. Just leverage.</span>
          </p>
        </div>
      </section>

      {/* ── Latest Guides ── */}
      <section className="py-[140px] px-8">
        <div className="max-w-site mx-auto">
          <div className="text-center mb-20">
            <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
              Latest Guides
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
              Start learning<br />
              <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
                right now.
              </span>
            </h2>
          </div>
          {latestGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestGuides.map((guide) => (
                <GuideCard
                  key={guide.slug}
                  title={guide.title}
                  slug={guide.slug}
                  pillar={guide.pillar}
                  tldr={guide.tldr[0]}
                  date={guide.date}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-brand-gray-400 text-[0.9rem]">
              Guides coming soon. Follow along for updates.
            </p>
          )}
          {latestGuides.length > 0 && (
            <div className="text-center mt-10">
              <Link
                href="/guides"
                className="text-accent hover:text-accent-hover text-[0.88rem] font-semibold no-underline transition-colors duration-200"
              >
                View all guides &rarr;
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── Content Pillars ── */}
      <section className="py-[140px] px-8 bg-brand-gray-50">
        <div className="max-w-site mx-auto">
          <div className="text-center mb-20">
            <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
              What You&rsquo;ll Learn
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
              Five paths to<br />
              <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
                AI competence.
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <Link
                key={p.id}
                href={`/guides?pillar=${p.id}`}
                className="border border-brand-gray-100 bg-brand-white rounded-brand p-8 no-underline transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-[1rem] font-semibold tracking-tight text-brand-gray-800 mb-2">
                  {p.label}
                </h3>
                <p className="text-[0.84rem] text-brand-gray-600 leading-relaxed">
                  {p.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Work With Me ── */}
      <section className="py-[100px] px-8">
        <div className="max-w-narrow mx-auto text-center">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
            Work With Me
          </p>
          <h2 className="font-display text-[clamp(1.4rem,2.5vw,2rem)] font-bold leading-tight tracking-tight mb-4">
            Need help implementing AI in your business?
          </h2>
          <p className="text-[0.95rem] text-brand-gray-600 leading-relaxed mb-8">
            I work with a handful of companies at a time to audit, build, and scale AI systems that actually deliver ROI.
          </p>
          <Link
            href="/services"
            className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-lg no-underline"
          >
            Book a call &rarr;
          </Link>
        </div>
      </section>

      {/* ── Follow CTA ── */}
      <section className="py-[100px] px-8 bg-[#060a18] text-center">
        <div className="max-w-narrow mx-auto">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-tight text-brand-off-white mb-4">
            New guides every week.<br />
            <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
              Follow along.
            </span>
          </h2>
          <p className="text-[0.95rem] text-white/50 leading-relaxed mb-8">
            Practical AI tips, tutorials, and real examples. No fluff.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#instagram"
              className="bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline"
            >
              Instagram
            </a>
            <a
              href="#tiktok"
              className="border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline"
            >
              TikTok
            </a>
            <a
              href="#youtube"
              className="border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline"
            >
              YouTube
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**Note:** This page imports `getLatestGuides` from `@/lib/guides` which doesn't exist yet. Create a stub for now — Task 7 will build it properly.

**Step 3: Create stub lib/guides.ts**

Create `website/lib/guides.ts`:

```typescript
export interface Guide {
  title: string;
  slug: string;
  pillar: string;
  tldr: string[];
  video: string;
  relatedGuides: string[];
  date: string;
  content: string;
}

export async function getLatestGuides(count: number): Promise<Guide[]> {
  return getAllGuides().then((guides) =>
    guides.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, count)
  );
}

export async function getAllGuides(): Promise<Guide[]> {
  // Will be implemented in Task 7
  return [];
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  // Will be implemented in Task 7
  return null;
}
```

**Step 4: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: Homepage renders with hero (sphere), mission strip, "guides coming soon" message, content pillars, work with me, follow CTA. No errors.

**Step 5: Commit**

```bash
git add website/app/page.tsx website/components/GuideCard.tsx website/lib/guides.ts
git commit -m "feat: build homepage — hero, mission, guides, pillars, CTAs"
```

---

### Task 7: Implement MDX Guide Loading

**Files:**
- Modify: `website/lib/guides.ts` (full implementation)
- Create: `website/content/guides/` (directory)

**Step 1: Implement guide loading from MDX files**

Replace `website/lib/guides.ts` with:

```typescript
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const guidesDirectory = path.join(process.cwd(), "content", "guides");

export interface GuideFrontmatter {
  title: string;
  slug: string;
  pillar: string;
  tldr: string[];
  video: string;
  relatedGuides: string[];
  date: string;
}

export interface Guide extends GuideFrontmatter {
  content: string;
}

export async function getAllGuides(): Promise<Guide[]> {
  if (!fs.existsSync(guidesDirectory)) return [];

  const files = fs.readdirSync(guidesDirectory).filter((f) => f.endsWith(".mdx"));

  return files.map((filename) => {
    const filePath = path.join(guidesDirectory, filename);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    return {
      ...(data as GuideFrontmatter),
      content,
    };
  });
}

export async function getLatestGuides(count: number): Promise<Guide[]> {
  const guides = await getAllGuides();
  return guides
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const guides = await getAllGuides();
  return guides.find((g) => g.slug === slug) || null;
}

export async function getGuidesByPillar(pillar: string): Promise<Guide[]> {
  const guides = await getAllGuides();
  return guides
    .filter((g) => g.pillar === pillar)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
```

**Step 2: Create content/guides directory**

```bash
mkdir -p /Users/danielladerman/Desktop/CC/website/content/guides
```

**Step 3: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: Homepage still works, "Guides coming soon" message shows (no MDX files yet).

**Step 4: Commit**

```bash
git add website/lib/guides.ts
git commit -m "feat: implement MDX guide loading from content/guides/"
```

---

### Task 8: Build Guides Hub Page (/guides)

**Files:**
- Create: `website/app/guides/page.tsx`
- Create: `website/components/PillarFilter.tsx`

**Step 1: Create PillarFilter component**

Create `website/components/PillarFilter.tsx`:

```tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";

const pillars = [
  { id: "all", label: "All" },
  { id: "start-here", label: "Start Here" },
  { id: "ai-that-works", label: "AI That Works" },
  { id: "prompts", label: "Prompts" },
  { id: "safety", label: "Safety" },
  { id: "real-examples", label: "Real Examples" },
];

export default function PillarFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("pillar") || "all";

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-16">
      {pillars.map((p) => (
        <button
          key={p.id}
          onClick={() =>
            router.push(p.id === "all" ? "/guides" : `/guides?pillar=${p.id}`, {
              scroll: false,
            })
          }
          className={`font-display text-[0.78rem] font-semibold px-4 py-2 rounded-full transition-all duration-200 border ${
            active === p.id
              ? "bg-accent text-white border-accent"
              : "bg-transparent text-brand-gray-600 border-brand-gray-200 hover:border-accent hover:text-accent"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
```

**Step 2: Create guides hub page**

Create `website/app/guides/page.tsx`:

```tsx
import { Suspense } from "react";
import { getAllGuides } from "@/lib/guides";
import GuideCard from "@/components/GuideCard";
import PillarFilter from "@/components/PillarFilter";

interface PageProps {
  searchParams: Promise<{ pillar?: string }>;
}

export const metadata = {
  title: "Guides — 02ai",
  description: "Learn AI step by step. Practical guides with video, key steps, and real examples.",
};

export default async function GuidesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const pillar = params.pillar;
  const allGuides = await getAllGuides();
  const guides = pillar
    ? allGuides.filter((g) => g.pillar === pillar)
    : allGuides;
  const sorted = guides.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="pt-[120px] pb-[140px] px-8">
      <div className="max-w-site mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight mb-4">
            Guides
          </h1>
          <p className="text-[1rem] text-brand-gray-600 max-w-[480px] mx-auto">
            Learn AI step by step. No fluff.
          </p>
        </div>

        <Suspense fallback={null}>
          <PillarFilter />
        </Suspense>

        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((guide) => (
              <GuideCard
                key={guide.slug}
                title={guide.title}
                slug={guide.slug}
                pillar={guide.pillar}
                tldr={guide.tldr[0]}
                date={guide.date}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-brand-gray-400 py-20">
            {pillar
              ? "No guides in this category yet. Check back soon."
              : "Guides coming soon. Follow along for updates."}
          </p>
        )}
      </div>
    </main>
  );
}
```

**Step 3: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Expected: /guides page renders with title, pillar filter tabs, "coming soon" message.

**Step 4: Commit**

```bash
git add website/app/guides/page.tsx website/components/PillarFilter.tsx
git commit -m "feat: build guides hub page with pillar filtering"
```

---

### Task 9: Build Individual Guide Page (/guides/[slug])

**Files:**
- Create: `website/app/guides/[slug]/page.tsx`
- Create: `website/components/VideoEmbed.tsx`
- Create: `website/components/Transcript.tsx`

**Step 1: Create VideoEmbed component**

Create `website/components/VideoEmbed.tsx`:

```tsx
interface VideoEmbedProps {
  url: string;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function VideoEmbed({ url }: VideoEmbedProps) {
  const ytId = getYouTubeId(url);

  if (ytId) {
    return (
      <div className="relative w-full pb-[56.25%] rounded-brand-sm overflow-hidden bg-brand-black mb-10">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${ytId}`}
          title="Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  // Fallback: link to video
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-brand-gray-50 border border-brand-gray-100 rounded-brand-sm p-8 text-center mb-10 no-underline hover:border-accent transition-colors duration-200"
    >
      <p className="text-[0.88rem] font-semibold text-accent">Watch the video &rarr;</p>
    </a>
  );
}
```

**Step 2: Create Transcript component**

Create `website/components/Transcript.tsx`:

```tsx
"use client";

import { useState } from "react";

interface TranscriptProps {
  children: React.ReactNode;
}

export default function Transcript({ children }: TranscriptProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-brand-gray-100 mt-12 pt-8">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 font-display text-[0.88rem] font-semibold text-brand-gray-600 hover:text-brand-gray-800 transition-colors duration-200 bg-none border-none cursor-pointer"
      >
        <span
          className={`inline-block transition-transform duration-200 ${
            open ? "rotate-90" : ""
          }`}
        >
          &#9654;
        </span>
        Full Transcript
      </button>
      {open && (
        <div className="mt-6 text-[0.88rem] text-brand-gray-600 leading-relaxed space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}
```

**Step 3: Create individual guide page**

Create `website/app/guides/[slug]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import VideoEmbed from "@/components/VideoEmbed";
import Transcript from "@/components/Transcript";
import GuideCard from "@/components/GuideCard";
import { MDXRemote } from "next-mdx-remote/rsc";

const pillarLabels: Record<string, string> = {
  "start-here": "Start Here",
  "ai-that-works": "AI That Works",
  "prompts": "Prompts",
  "safety": "Safety",
  "real-examples": "Real Examples",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = await getAllGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} — 02ai Guides`,
    description: guide.tldr.join(" "),
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) notFound();

  const allGuides = await getAllGuides();
  const relatedGuides = allGuides.filter((g) =>
    guide.relatedGuides.includes(g.slug)
  );

  // Split content at "## Full Transcript" if present
  const transcriptSplit = guide.content.split(/^## Full Transcript$/m);
  const articleContent = transcriptSplit[0];
  const transcriptContent = transcriptSplit[1] || null;

  return (
    <main className="pt-[120px] pb-[140px] px-8">
      <div className="max-w-narrow mx-auto">
        {/* Back + pillar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/guides"
            className="text-[0.82rem] text-brand-gray-400 hover:text-accent no-underline transition-colors duration-200"
          >
            &larr; Back to Guides
          </Link>
          <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent">
            {pillarLabels[guide.pillar] || guide.pillar}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-tight leading-tight mb-8">
          {guide.title}
        </h1>

        {/* Video */}
        {guide.video && <VideoEmbed url={guide.video} />}

        {/* TL;DR */}
        <div className="bg-brand-gray-50 border border-brand-gray-100 rounded-brand-sm p-6 mb-10">
          <h2 className="font-display text-[0.82rem] font-semibold uppercase tracking-wider text-brand-gray-800 mb-3">
            TL;DR
          </h2>
          <ul className="space-y-2">
            {guide.tldr.map((item, i) => (
              <li
                key={i}
                className="text-[0.88rem] text-brand-gray-600 leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Article content */}
        <article className="prose prose-gray max-w-none [&_h2]:font-display [&_h2]:text-[1.3rem] [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-[0.92rem] [&_p]:leading-relaxed [&_p]:text-brand-gray-600 [&_p]:mb-4">
          <MDXRemote source={articleContent} components={{ Transcript }} />
        </article>

        {/* Transcript */}
        {transcriptContent && (
          <Transcript>
            <MDXRemote source={transcriptContent} />
          </Transcript>
        )}

        {/* Related guides */}
        {relatedGuides.length > 0 && (
          <div className="border-t border-brand-gray-100 mt-12 pt-12">
            <h2 className="font-display text-[1.1rem] font-semibold tracking-tight mb-6">
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedGuides.map((g) => (
                <GuideCard
                  key={g.slug}
                  title={g.title}
                  slug={g.slug}
                  pillar={g.pillar}
                  tldr={g.tldr[0]}
                  date={g.date}
                />
              ))}
            </div>
          </div>
        )}

        {/* Follow CTA */}
        <div className="border-t border-brand-gray-100 mt-12 pt-12 text-center">
          <p className="text-[0.95rem] text-brand-gray-600 mb-4">
            Found this helpful? More guides every week.
          </p>
          <a
            href="#instagram"
            className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
    </main>
  );
}
```

**Step 4: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Visit /guides/test — should show 404 (no guides yet). That's correct.

**Step 5: Commit**

```bash
git add website/app/guides/\[slug\]/page.tsx website/components/VideoEmbed.tsx website/components/Transcript.tsx
git commit -m "feat: build individual guide page with video embed, TL;DR, transcript"
```

---

### Task 10: Create Seed Guide Content

**Files:**
- Create: `website/content/guides/getting-started-with-claude-code.mdx`
- Create: `website/content/guides/what-is-claude-code.mdx`
- Create: `website/content/guides/first-prompt-that-works.mdx`

**Step 1: Create first seed guide**

Create `website/content/guides/getting-started-with-claude-code.mdx`:

```mdx
---
title: "Getting Started with Claude Code — Your First 5 Minutes"
slug: "getting-started-with-claude-code"
pillar: "start-here"
tldr:
  - "Install Claude Code from your terminal in under 2 minutes"
  - "Give it context about what you're working on"
  - "Ask it to do one real task — and watch it work"
video: "https://youtube.com/watch?v=placeholder"
relatedGuides: ["what-is-claude-code", "first-prompt-that-works"]
date: "2026-03-05"
---

## Why This Matters

Most people hear about AI tools and think "cool, maybe later." But the gap between people who use AI and people who don't is growing every week.

Claude Code is one of the most powerful AI tools available right now. It's not a chatbot — it's a coding partner that can read your files, run commands, and build things alongside you.

Here's how to get started in 5 minutes.

## Step 1: Install It

Open your terminal and run:

```
npm install -g @anthropic-ai/claude-code
```

That's it. You now have Claude Code on your machine.

## Step 2: Give It Context

Navigate to any project folder and type `claude`. It'll start up and read your project structure.

The key insight: **the more context you give, the better it performs.** Tell it what the project is, what you're trying to do, and any constraints.

## Step 3: Ask It to Do Something Real

Don't start with "write me a function." Start with something you actually need done:

> "Look at this project and tell me: what are 3 tasks you could automate for me? And what's the first step for each?"

This gives you a roadmap, not just code.

## What's Next

Once you've done your first task with Claude Code, you'll start seeing opportunities everywhere. That's the point — AI becomes a tool you reach for naturally.

## Full Transcript

Coming soon — this guide will be updated with the full video transcript once the reel is published.
```

**Step 2: Create second seed guide**

Create `website/content/guides/what-is-claude-code.mdx`:

```mdx
---
title: "What Is Claude Code? (And How Is It Different from ChatGPT?)"
slug: "what-is-claude-code"
pillar: "start-here"
tldr:
  - "Claude Code is an AI coding partner that lives in your terminal"
  - "Unlike ChatGPT, it can read your files, run commands, and make changes"
  - "It's not just for developers — anyone can use it to build things"
video: "https://youtube.com/watch?v=placeholder"
relatedGuides: ["getting-started-with-claude-code", "first-prompt-that-works"]
date: "2026-03-03"
---

## The Short Answer

Claude Code is an AI tool made by Anthropic that runs in your terminal (that black screen with text that developers use). But here's the thing — you don't need to be a developer to use it.

Think of it like this:
- **ChatGPT** = a really smart person you text with
- **Claude Code** = a really smart person sitting next to you at your computer, who can see your screen and actually do things

## What Makes It Different

ChatGPT can give you advice. Claude Code can give you advice *and then do the thing.*

It can:
- Read all the files in your project
- Write and edit code
- Run commands on your computer
- Build entire features step by step

## Who Is This For?

If you've ever thought "I wish I could just tell a computer what to build and have it do it" — that's Claude Code.

It's for:
- People building websites or apps
- Business owners who want to automate workflows
- Anyone who wants to prototype an idea fast
- People who code but want to move 10x faster

## Full Transcript

Coming soon.
```

**Step 3: Create third seed guide**

Create `website/content/guides/first-prompt-that-works.mdx`:

```mdx
---
title: "Your First Prompt That Actually Works"
slug: "first-prompt-that-works"
pillar: "prompts"
tldr:
  - "Most people write prompts like Google searches — that's why they get bad results"
  - "Good prompts give context, specify the format, and ask for one thing"
  - "Template: 'I'm [who]. I'm working on [what]. I need [specific output].'"
video: "https://youtube.com/watch?v=placeholder"
relatedGuides: ["getting-started-with-claude-code", "what-is-claude-code"]
date: "2026-03-01"
---

## Why Most Prompts Suck

People type into AI like they type into Google: short, vague, hoping for magic.

"Write me a business plan."

That's not a prompt. That's a wish. And the AI will give you a generic, useless response.

## The Framework

Good prompts have three parts:

1. **Context** — Who are you? What's the situation?
2. **Task** — What specifically do you need?
3. **Format** — How should the output look?

## Example

Bad: "Write me a marketing email"

Good: "I run a small landscaping business in Melbourne. I need a follow-up email for homeowners who requested a quote but haven't responded in 7 days. Keep it friendly, short (under 100 words), and end with a soft CTA to book a call."

See the difference? The second one gives the AI everything it needs to give you something actually useful.

## The Template

Use this until it becomes second nature:

> I'm [your role/context].
> I'm working on [specific project or task].
> I need [specific deliverable + constraints].

## Full Transcript

Coming soon.
```

**Step 4: Verify all guides load**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Visit:
- `/` — should show 3 guide cards in "Latest Guides"
- `/guides` — should show all 3 guides with pillar filter
- `/guides/getting-started-with-claude-code` — should show full guide page

**Step 5: Commit**

```bash
git add website/content/guides/
git commit -m "feat: add 3 seed guides — getting started, what is Claude Code, first prompt"
```

---

### Task 11: Build Services Page

**Files:**
- Create: `website/app/services/page.tsx`
- Create: `website/components/StatsRibbon.tsx`

This task ports the current site's consulting content (stats, problem cards, services, process, fit check) into a Next.js page.

**Step 1: Create StatsRibbon component**

Create `website/components/StatsRibbon.tsx`:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  target: number;
  unit: string;
  label: string;
  source: string;
  sourceUrl: string;
}

const stats: Stat[] = [
  {
    target: 87,
    unit: "%",
    label: "of SMBs report increased productivity with AI",
    source: "Service Direct AI Report",
    sourceUrl: "https://servicedirect.com/resources/small-business-ai-report/",
  },
  {
    target: 30,
    unit: "%",
    label: "higher campaign ROI with AI-driven marketing",
    source: "MassMetric B2B Report",
    sourceUrl: "https://www.massmetric.com/blog/ai-powered-b2b-demand-generation-strategy-for-2026",
  },
  {
    target: 40,
    unit: "%+",
    label: "productivity gains from AI-powered sales",
    source: "Deloitte State of AI 2026",
    sourceUrl: "https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/services/consulting/2026/state-of-ai-2026.pdf",
  },
];

function useCountUp(target: number, trigger: boolean, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const v = 1 - Math.pow(1 - t, 4); // ease out quart
      setValue(Math.round(v * target));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [trigger, target, duration]);

  return value;
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const value = useCountUp(stat.target, visible);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <span className="font-display text-[clamp(2.4rem,4vw,3.4rem)] font-extrabold tracking-tight text-brand-gray-800 leading-none">
        {value}
      </span>
      <span className="font-display text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-accent">
        {stat.unit}
      </span>
      <span className="block mt-2 text-[0.78rem] text-brand-gray-400 leading-snug max-w-[220px] mx-auto">
        {stat.label}
      </span>
      <a
        href={stat.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block mt-1.5 font-display text-[0.62rem] font-medium text-brand-gray-200 tracking-wide no-underline hover:text-accent transition-colors duration-200"
      >
        {stat.source}
      </a>
    </div>
  );
}

export default function StatsRibbon() {
  return (
    <section className="py-16 border-y border-brand-gray-100">
      <div className="max-w-site mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.source} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Create services page**

Create `website/app/services/page.tsx`. Port the existing site's Problem, Services, Process, Results, Fit Check, and Contact sections. This is long but straightforward — convert the existing HTML to JSX with Tailwind classes matching the original CSS.

The full services page should include these sections in order:
1. Hero header ("Work with 02ai")
2. StatsRibbon component
3. The Problem (4 glass cards — port from current site)
4. What I Do (3 service cards — port from current site)
5. How It Works (4-step journey — port from current site)
6. Fit Check (great fit / not a fit — port from current site)
7. Book a Call CTA (replace form with booking link)

Reference the existing `index.html` sections and `style.css` classes. Convert each CSS class to equivalent Tailwind utilities + the global styles already in `globals.css` (`.glass-card`, `.anim`).

```tsx
import type { Metadata } from "next";
import StatsRibbon from "@/components/StatsRibbon";

export const metadata: Metadata = {
  title: "Services — 02ai",
  description: "AI implementation for businesses. Audit, build, and scale AI systems that deliver measurable ROI.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="pt-[140px] pb-20 px-8 text-center">
        <div className="max-w-narrow mx-auto">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
            Services
          </p>
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight mb-4">
            Work with 02ai<span className="text-accent">.</span>
          </h1>
          <p className="text-[1rem] text-brand-gray-600 leading-relaxed mb-8 max-w-[480px] mx-auto">
            I help businesses implement AI that actually works. No strategy decks. No buzzwords. Just working systems that save time and make money.
          </p>
          <a
            href="#book"
            className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-[1.03] no-underline"
          >
            Book a call &rarr;
          </a>
        </div>
      </section>

      {/* ── Stats Ribbon ── */}
      <StatsRibbon />

      {/* ── The Problem ── */}
      <section className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-narrow mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">
            The Problem
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Most businesses know AI matters.<br />
            <span className="text-white/30">Few know how to make it work.</span>
          </h2>
        </div>
        <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { num: "01", title: "No Internal Expertise", desc: "49% of business leaders say lack of AI skills is their biggest barrier. Hiring an AI team is expensive and slow.", pct: 49, label: "49% lack skills" },
            { num: "02", title: "Pilot Graveyard", desc: "You tried ChatGPT, maybe a chatbot. Cool demo, zero impact on revenue. Sound familiar?", pct: 80, label: "80% see no revenue impact" },
            { num: "03", title: "Integration Nightmare", desc: "72% of AI adopters struggle to fit AI into existing workflows. Tools don't talk to each other.", pct: 72, label: "72% struggle to integrate" },
            { num: "04", title: "ROI Is a Mystery", desc: "Only 20% of organizations report actual revenue growth from AI. The other 80% spend without measuring.", pct: 20, label: "Only 20% see revenue growth" },
          ].map((card) => (
            <article key={card.num} className="glass-card">
              <span className="font-display text-[0.72rem] font-semibold text-accent-light tracking-wide block mb-4">
                {card.num}
              </span>
              <h3 className="font-display text-[1.15rem] font-semibold tracking-tight text-brand-off-white mb-2.5">
                {card.title}
              </h3>
              <p className="text-[0.88rem] text-white/50 leading-relaxed mb-6">
                {card.desc}
              </p>
              <div className="flex flex-col gap-2">
                <div className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light transition-all duration-[1.2s]"
                    style={{ width: `${card.pct}%` }}
                  />
                </div>
                <span className="font-display text-[0.72rem] font-semibold text-accent-light tracking-wide">
                  {card.label}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── What I Do ── */}
      <section className="py-[140px] px-8">
        <div className="max-w-narrow mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
            What I Do
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Three services.<br />
            One goal: <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">measurable ROI.</span>
          </h2>
        </div>
        <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              phase: "Phase 1", label: "Discover", title: "AI Readiness Audit", featured: false,
              desc: "I analyze your operations, tech stack, and workflows to find the highest-ROI AI opportunities specific to your business.",
              items: ["Full workflow & tech stack assessment", "Top 3 AI opportunities ranked by ROI", "Actionable roadmap with projected savings", "Competitive AI landscape briefing"],
              bottom: "A clear plan with numbers, not buzzwords",
            },
            {
              phase: "Phase 2", label: "Build", title: "AI Implementation Sprint", featured: true,
              desc: "I build and deploy AI solutions in focused 2–4 week sprints. Real tools, real integration, real results.",
              items: ["Automated customer support & triage", "AI-powered lead scoring & outreach", "Document processing & data extraction", "Reporting and analytics automation"],
              bottom: "Working AI in production with KPI tracking",
            },
            {
              phase: "Phase 3", label: "Scale", title: "Ongoing AI Optimization", featured: false,
              desc: "Monthly partnership to continuously improve and expand AI across your business. I grow with you.",
              items: ["Performance monitoring & A/B testing", "New use case identification & deployment", "Team training and upskilling", "Quarterly ROI reviews"],
              bottom: "Compounding AI advantage, month over month",
            },
          ].map((svc) => (
            <article
              key={svc.phase}
              className={`relative bg-brand-white border rounded-brand p-9 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                svc.featured
                  ? "border-accent shadow-[0_0_0_1px_#2563eb]"
                  : "border-brand-gray-100 hover:border-brand-gray-200"
              }`}
            >
              {svc.featured && (
                <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 bg-accent text-white font-display text-[0.65rem] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full whitespace-nowrap">
                  Most popular
                </span>
              )}
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-brand-gray-400">
                  {svc.phase}
                </span>
                <span className="font-display text-[0.72rem] font-bold uppercase tracking-wide text-accent">
                  {svc.label}
                </span>
              </div>
              <h3 className="font-display text-[1.2rem] font-bold tracking-tight mb-2.5">
                {svc.title}
              </h3>
              <p className="text-[0.86rem] text-brand-gray-600 leading-relaxed mb-6">
                {svc.desc}
              </p>
              <ul className="flex-grow mb-6 space-y-0">
                {svc.items.map((item) => (
                  <li
                    key={item}
                    className="text-[0.84rem] text-brand-gray-600 py-2.5 pl-[18px] relative border-b border-brand-gray-50 last:border-0 before:content-[''] before:absolute before:left-0 before:top-[16px] before:w-[5px] before:h-[5px] before:rounded-full before:bg-accent before:opacity-50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-5 border-t border-brand-gray-100 font-display text-[0.76rem] font-semibold text-accent tracking-tight">
                {svc.bottom}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-narrow mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">
            How It Works
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            From first call to<br />
            <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">measurable results.</span>
          </h2>
        </div>
        <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: "01", title: "Discovery Call", desc: "30-minute conversation to understand your business, pain points, and goals. I'll tell you honestly if AI is the right move.", time: "30 minutes" },
            { num: "02", title: "AI Readiness Audit", desc: "I dig into your workflows, data, and tech. You get a prioritized roadmap with projected ROI for each opportunity.", time: "3–5 days" },
            { num: "03", title: "Implementation Sprint", desc: "I pick the highest-impact opportunity and build it. Working AI in production with clear KPIs defined upfront.", time: "2–4 weeks" },
            { num: "04", title: "Measure & Scale", desc: "Track real results. If it works (it will), we tackle the next opportunity. Your team learns to own the solution.", time: "Ongoing" },
          ].map((step) => (
            <div key={step.num} className="text-center group">
              <div className="w-11 h-11 rounded-full border-2 border-white/[0.12] flex items-center justify-center mx-auto mb-6 bg-brand-black transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(37,99,235,0.12)]">
                <span className="font-display text-[0.75rem] font-bold text-white/40 group-hover:text-accent-light transition-colors duration-300">
                  {step.num}
                </span>
              </div>
              <h3 className="font-display text-[1rem] font-semibold tracking-tight text-brand-off-white mb-2.5">
                {step.title}
              </h3>
              <p className="text-[0.84rem] text-white/40 leading-relaxed mb-4">
                {step.desc}
              </p>
              <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent-light px-3 py-1 bg-[var(--accent-glow)] rounded-full">
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Fit Check ── */}
      <section className="py-[140px] px-8 bg-brand-gray-50">
        <div className="max-w-narrow mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">
            Fit Check
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Is this right<br />
            <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">for you?</span>
          </h2>
        </div>
        <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-brand p-10">
            <h3 className="font-display text-[1.1rem] font-bold tracking-tight text-[#15803d] flex items-center gap-2.5 mb-6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#22c55e]"><path d="M20 6 9 17l-5-5"/></svg>
              Great fit
            </h3>
            <ul className="space-y-0">
              {[
                "$500K–$50M in annual revenue",
                "5–100 employees",
                "Repetitive manual processes eating your margins",
                "Growing but struggling to scale without more headcount",
                "Leadership that wants results, not just experiments",
              ].map((item) => (
                <li key={item} className="text-[0.88rem] text-brand-gray-600 py-2.5 pl-[22px] relative leading-snug before:content-['+'] before:absolute before:left-1 before:top-2.5 before:text-[#22c55e] before:font-bold">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#fef2f2] border border-[#fecaca] rounded-brand p-10">
            <h3 className="font-display text-[1.1rem] font-bold tracking-tight text-[#b91c1c] flex items-center gap-2.5 mb-6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#ef4444]"><path d="M18 6 6 18M6 6l12 12"/></svg>
              Not a fit
            </h3>
            <ul className="space-y-0">
              {[
                "Pre-revenue startups (focus on product-market fit first)",
                "Enterprises with 500+ employees",
                "Looking for a chatbot and nothing else",
                "Not willing to measure and track ROI",
                "Want AI for the buzzword, not the business impact",
              ].map((item) => (
                <li key={item} className="text-[0.88rem] text-brand-gray-600 py-2.5 pl-[22px] relative leading-snug before:content-['–'] before:absolute before:left-1 before:top-2.5 before:text-[#ef4444] before:font-bold">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Book a Call CTA ── */}
      <section id="book" className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-narrow mx-auto text-center">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">
            Get Started
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight tracking-tight text-brand-off-white mb-4">
            Get your free<br />AI Readiness Audit.
          </h2>
          <p className="text-[0.95rem] text-white/50 leading-relaxed mb-8 max-w-[460px] mx-auto">
            30-minute call. I identify your top 3 AI opportunities and give you a projected ROI — whether you work with me or not.
          </p>
          <div className="flex flex-col items-center gap-6 mb-8">
            {["No spam", "No hard sell", "Honest assessment"].map((promise) => (
              <span key={promise} className="flex items-center gap-2 text-[0.85rem] text-white/50 font-medium">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-accent-light"><path d="M20 6 9 17l-5-5"/></svg>
                {promise}
              </span>
            ))}
          </div>
          <a
            href="#calendly-placeholder"
            className="inline-block bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_24px_rgba(51,136,255,0.35)] no-underline"
          >
            Book your free call &rarr;
          </a>
        </div>
      </section>
    </main>
  );
}
```

**Step 3: Verify**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run dev
```

Visit `/services` — should show the full consulting page with all sections ported from the current site.

**Step 4: Commit**

```bash
git add website/app/services/page.tsx website/components/StatsRibbon.tsx
git commit -m "feat: build services page — stats, problem, services, process, fit check, CTA"
```

---

### Task 12: Final Build Verification

**Step 1: Run production build**

```bash
cd /Users/danielladerman/Desktop/CC/website && npm run build
```

Expected: Build succeeds with no errors. All pages statically generated.

**Step 2: Fix any build errors**

Common issues to watch for:
- Three.js imports may need adjustment (`three/examples/jsm/` vs `three/addons/`)
- MDX rendering may need `next.config.ts` configuration
- TypeScript strict mode issues

**Step 3: Test all routes**

```bash
npm run dev
```

Visit and verify:
- `/` — Homepage with sphere, mission, guides, pillars, work with me, follow CTA
- `/guides` — Guides hub with 3 cards, pillar filter
- `/guides/getting-started-with-claude-code` — Full guide page
- `/guides/what-is-claude-code` — Full guide page
- `/guides/first-prompt-that-works` — Full guide page
- `/services` — Full consulting page

**Step 4: Test mobile layout**

Open DevTools → toggle device toolbar → test at 375px width for all pages.

**Step 5: Check all links work**

- Nav links: Guides, Services, Follow on Instagram (placeholder)
- Guide cards link to correct slugs
- Related guides link correctly
- Back to Guides links work
- Footer links work

**Step 6: Final commit**

```bash
git add -A
git commit -m "feat: complete 02ai website rebuild — all pages verified"
```

---

## Summary

| Task | What | Key Files |
|------|------|-----------|
| 1 | Init Next.js project | `website/` (new) |
| 2 | Design system (Tailwind + globals) | `tailwind.config.ts`, `globals.css`, `layout.tsx` |
| 3 | Nav component | `components/Nav.tsx` |
| 4 | Footer component | `components/Footer.tsx` |
| 5 | Three.js HeroSphere | `components/HeroSphere.tsx` |
| 6 | Homepage | `app/page.tsx`, `components/GuideCard.tsx` |
| 7 | MDX guide loading | `lib/guides.ts`, `content/guides/` |
| 8 | Guides hub (/guides) | `app/guides/page.tsx`, `components/PillarFilter.tsx` |
| 9 | Individual guide page | `app/guides/[slug]/page.tsx`, `VideoEmbed.tsx`, `Transcript.tsx` |
| 10 | Seed guide content | 3 MDX files |
| 11 | Services page | `app/services/page.tsx`, `components/StatsRibbon.tsx` |
| 12 | Final build verification | All pages tested |

**After this plan:** The 02ai website is fully rebuilt as a Next.js site with 4 pages, 3 seed guides, the ported Three.js sphere, and the consulting page preserved. Ready to deploy to Vercel and start the content flywheel.
