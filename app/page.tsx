"use client";

import dynamic from "next/dynamic";
import { useModelLoader } from "@/hooks/useModelLoader";
import Dropzone from "@/components/Dropzone";
import InfoPanel from "@/components/InfoPanel";

// Dynamically import ModelViewer to avoid SSR issues with Three.js
const ModelViewer = dynamic(() => import("@/components/ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            border: "2px solid rgba(99,102,241,0.15)",
            borderTopColor: "#6366f1",
            animation: "spin 1s linear infinite",
          }}
        />
        <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
          Iniciando visualizador…
        </p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const { model, loadModel, resetModel } = useModelLoader();

  return (
    <main
      className="relative w-full min-h-screen flex flex-col"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* ── Background decoration ─────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {/* Top-left orb */}
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "-10%",
            width: "60vw",
            height: "60vw",
            maxWidth: "700px",
            maxHeight: "700px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Bottom-right orb */}
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            right: "-10%",
            width: "50vw",
            height: "50vw",
            maxWidth: "600px",
            maxHeight: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(129,140,248,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        {/* Subtle grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ── Top navbar ───────────────────────────────────────────────── */}
      <header
        className="relative z-10 flex items-center justify-between px-6 py-4"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(10,10,20,0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #6366f1, #818cf8)",
              boxShadow: "0 0 16px rgba(99,102,241,0.4)",
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
              <path
                d="M12 2L22 7V17L12 22L2 17V7L12 2Z"
                fill="rgba(255,255,255,0.9)"
              />
            </svg>
          </div>
          <span
            className="text-base font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            3D Model Viewer
          </span>
          <span
            className="hidden sm:inline-flex px-2 py-0.5 text-xs font-medium rounded-full"
            style={{
              background: "rgba(99,102,241,0.15)",
              color: "#818cf8",
              border: "1px solid rgba(99,102,241,0.25)",
            }}
          >
            GLB · GLTF
          </span>
        </div>

        <div className="flex items-center gap-4">
          {model.url && (
            <button
              id="nav-reset-button"
              type="button"
              onClick={resetModel}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-secondary)",
                cursor: "pointer",
              }}
              aria-label="Cargar un nuevo modelo"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.989a.75.75 0 00-.75.75v4.242a.75.75 0 001.5 0v-2.43l.31.31a7 7 0 0011.712-3.138.75.75 0 00-1.449-.39zm1.23-3.723a.75.75 0 00.219-.53V2.929a.75.75 0 00-1.5 0V5.36l-.31-.31A7 7 0 003.239 8.188a.75.75 0 101.448.389A5.5 5.5 0 0113.89 6.11l.311.31h-2.432a.75.75 0 000 1.5h4.243a.75.75 0 00.53-.219z" clipRule="evenodd" />
              </svg>
              <span className="hidden sm:inline">Nuevo modelo</span>
            </button>
          )}
          <a
            href="https://github.com/KhronosGroup/glTF-Sample-Assets"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs transition-colors duration-200 hover:text-indigo-400"
            style={{ color: "var(--text-muted)" }}
            aria-label="Ver modelos de ejemplo en GitHub"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
              <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
            </svg>
            Modelos de ejemplo
          </a>
        </div>
      </header>

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex flex-col">
        {model.url ? (
          /* ── 3D Viewer layout ── */
          <div className="flex-1 relative" style={{ minHeight: "calc(100vh - 65px)" }}>
            {/* Canvas fills available space */}
            <div className="absolute inset-0">
              <ModelViewer url={model.url} />
            </div>

            {/* Gradient vignette top */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "120px",
                background:
                  "linear-gradient(to bottom, rgba(10,10,20,0.4) 0%, transparent 100%)",
                pointerEvents: "none",
                zIndex: 5,
              }}
            />

            {/* Gradient vignette bottom */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "100px",
                background:
                  "linear-gradient(to top, rgba(10,10,20,0.5) 0%, transparent 100%)",
                pointerEvents: "none",
                zIndex: 5,
              }}
            />

            {/* Info panel — top-right on desktop, bottom bar on mobile */}
            <div
              className="absolute z-10 pointer-events-none"
              style={{
                top: "16px",
                right: "16px",
              }}
            >
              <InfoPanel
                fileName={model.fileName!}
                fileSize={model.fileSize ?? undefined}
                onReset={resetModel}
              />
            </div>

            {/* Bottom hint for mobile */}
            <div
              className="absolute z-10 bottom-4 left-1/2 sm:hidden"
              style={{ transform: "translateX(-50%)" }}
            >
              <p
                className="px-4 py-2 rounded-full text-xs"
                style={{
                  background: "rgba(10,10,20,0.7)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "var(--text-muted)",
                  whiteSpace: "nowrap",
                }}
              >
                🖐 Arrastra para rotar · Pellizca para zoom
              </p>
            </div>
          </div>
        ) : (
          /* ── Upload / Dropzone layout ── */
          <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
            <Dropzone onFileSelected={loadModel} />

            {/* Feature highlights */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl px-4 animate-fade-in">
              {[
                {
                  icon: "✨",
                  title: "Materiales PBR",
                  desc: "Texturas físicamente correctas con reflejos e IBL",
                },
                {
                  icon: "🎮",
                  title: "Cámara Orbital",
                  desc: "Rota, haz zoom y mueve la vista con el ratón o táctil",
                },
                {
                  icon: "⚡",
                  title: "WebGL Acelerado",
                  desc: "Renderizado en tiempo real usando GPU del navegador",
                },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="glass-card p-4 text-center"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="text-2xl mb-2" aria-hidden="true">
                    {feat.icon}
                  </div>
                  <h2
                    className="text-sm font-semibold mb-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {feat.title}
                  </h2>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
