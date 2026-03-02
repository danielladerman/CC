"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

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
    if (rect.width === 0 || rect.height === 0) return;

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

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(rect.width, rect.height),
      CONFIG.bloomStrength,
      CONFIG.bloomRadius,
      0.15
    );
    composer.addPass(bloomPass);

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

    const glowGeo = new THREE.SphereGeometry(CONFIG.sphereRadius * 0.92, 32, 32);
    const glowColor = new THREE.Color(CONFIG.color1).multiplyScalar(0.4);
    const glowMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: glowColor } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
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

    const mouse = new THREE.Vector2(9999, 9999);
    const raycaster = new THREE.Raycaster();
    const interactionSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), CONFIG.sphereRadius * 1.3);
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
    const onTouchStart = (e: TouchEvent) => { onTouchMove(e); pulseValue = 1.0; };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);
    container.addEventListener("click", onClick);
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchstart", onTouchStart, { passive: true });

    function getInteractionPoint() {
      raycaster.setFromCamera(mouse, camera);
      const target = new THREE.Vector3();
      return raycaster.ray.intersectSphere(interactionSphere, target) ? target : null;
    }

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

  return <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden" />;
}
