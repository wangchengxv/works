"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5);
    float dist = distance(uv, center + (uMouse - 0.5) * 0.12);
    float wave = sin((uv.x + uv.y) * 8.0 + uTime * 0.45) * 0.5 + 0.5;
    float glow = smoothstep(0.85, 0.0, dist) * 0.35;
    vec3 gold = vec3(0.79, 0.66, 0.42);
    vec3 dark = vec3(0.03, 0.03, 0.03);
    vec3 color = mix(dark, gold, wave * 0.18 + glow);
  gl_FragColor = vec4(color, 0.55);
  }
`;

function ShaderPlane() {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [],
  );

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      mouseRef.current = {
        x: event.clientX / window.innerWidth,
        y: 1 - event.clientY / window.innerHeight,
      };
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.06,
    );
  });

  return (
    <mesh scale={[2.4, 2.4, 1]}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        ref={materialRef}
        transparent
        uniforms={uniforms}
        vertexShader={vertexShader}
      />
    </mesh>
  );
}

export function HeroShader() {
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl");
      setWebglReady(Boolean(gl));
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (reducedMotion || !webglReady) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-80">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
