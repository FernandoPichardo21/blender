"use client";

import React, { Suspense, useEffect, useRef, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  useGLTF,
  Html,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";

// ─── Loader overlay ───────────────────────────────────────────────────────────
function LoaderOverlay() {
  const { progress, active } = useProgress();

  if (!active) return null;

  return (
    <Html center>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {/* Spinner */}
        <div style={{ position: "relative", width: "64px", height: "64px" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(99,102,241,0.15)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid transparent",
              borderTopColor: "#6366f1",
              borderRightColor: "#818cf8",
              animation: "spin 1s linear infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "8px",
              borderRadius: "50%",
              border: "2px solid transparent",
              borderTopColor: "rgba(129,140,248,0.5)",
              animation: "spin 1.5s linear infinite reverse",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "20px",
              borderRadius: "50%",
              background: "rgba(99,102,241,0.3)",
            }}
          />
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: "180px",
            height: "3px",
            background: "rgba(255,255,255,0.08)",
            borderRadius: "9999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(90deg, #6366f1, #818cf8)",
              borderRadius: "9999px",
              transition: "width 0.3s ease",
            }}
          />
        </div>

        {/* Text */}
        <p
          style={{
            color: "rgba(148,163,184,0.9)",
            fontSize: "13px",
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
          }}
        >
          Cargando modelo... {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}

// ─── Auto-center & scale scene helper ─────────────────────────────────────────
function SceneFitter({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null!);
  const { camera } = useThree();

  useEffect(() => {
    if (!groupRef.current) return;

    const box = new THREE.Box3().setFromObject(groupRef.current);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();

    box.getSize(size);
    box.getCenter(center);

    // Move group so its center is at origin
    groupRef.current.position.sub(center);

    // Compute scale so that the largest dimension fits within 2 units
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = 2.5;
    if (maxDim > 0) {
      const scale = targetSize / maxDim;
      groupRef.current.scale.setScalar(scale);
    }

    // Position camera to frame the object
    const fov = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
    const fitDistance = targetSize / (2 * Math.tan(fov / 2));
    camera.position.set(0, targetSize * 0.3, fitDistance * 1.4);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return <group ref={groupRef}>{children}</group>;
}

// ─── 3D Model loaded from an object URL ───────────────────────────────────────
interface ModelProps {
  url: string;
}

function Model({ url }: ModelProps) {
  const { scene } = useGLTF(url);

  // Clone the scene so it can be reused cleanly
  const cloned = useMemo(() => scene.clone(true), [scene]);

  // Enable shadows on every mesh in the scene
  useEffect(() => {
    cloned.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
  }, [cloned]);

  return <primitive object={cloned} />;
}

// ─── Shadow-catcher ground plane ──────────────────────────────────────────────
function GroundPlane() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.4, 0]}
      receiveShadow
    >
      <planeGeometry args={[30, 30]} />
      <shadowMaterial opacity={0.18} />
    </mesh>
  );
}

// ─── Main ModelViewer component ───────────────────────────────────────────────
interface ModelViewerProps {
  url: string;
}

export default function ModelViewer({ url }: ModelViewerProps) {
  return (
    <div className="canvas-container w-full h-full">
      <Canvas
        shadows
        camera={{ fov: 45, near: 0.01, far: 1000, position: [0, 1, 4] }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        style={{ background: "transparent" }}
        aria-label="Visor de modelo 3D interactivo"
      >
        {/* Ambient fill light */}
        <ambientLight intensity={0.35} />

        {/* Key directional light (with shadows) */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-near={0.1}
          shadow-camera-far={50}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
        />

        {/* Fill light from below-left */}
        <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#c7d2fe" />

        {/* Rim light */}
        <directionalLight position={[0, -2, -5]} intensity={0.25} color="#818cf8" />

        {/* IBL environment for PBR reflections */}
        <Environment preset="city" />

        {/* Ground shadow catcher */}
        <GroundPlane />

        {/* Loading overlay */}
        <Suspense fallback={<LoaderOverlay />}>
          <SceneFitter>
            <Model url={url} />
          </SceneFitter>
        </Suspense>

        {/* Orbit controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          minDistance={0.5}
          maxDistance={40}
          maxPolarAngle={Math.PI * 0.9}
          makeDefault
        />
      </Canvas>
    </div>
  );
}
