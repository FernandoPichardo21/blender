"use client";

import React from "react";

interface InfoPanelProps {
  fileName: string;
  fileSize?: number;
  onReset: () => void;
}

function formatFileSize(bytes?: number): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileExtension(name: string): string {
  return name.split(".").pop()?.toUpperCase() ?? "";
}

export default function InfoPanel({ fileName, fileSize, onReset }: InfoPanelProps) {
  const ext = getFileExtension(fileName);
  const baseName = fileName.includes(".")
    ? fileName.substring(0, fileName.lastIndexOf("."))
    : fileName;

  return (
    <div
      className="animate-slide-right flex flex-col gap-3 pointer-events-auto"
      style={{ minWidth: "220px", maxWidth: "280px" }}
    >
      {/* File info card */}
      <div
        className="glass-card p-4"
        style={{
          background: "rgba(10,10,20,0.75)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(99,102,241,0.2)",
          borderRadius: "16px",
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(99,102,241,0.2)",
              border: "1px solid rgba(99,102,241,0.35)",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                d="M12 2L22 7V17L12 22L2 17V7L12 2Z"
                stroke="#818cf8"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M12 2V12M12 12L22 7M12 12L2 7M12 12V22M12 12L22 17M12 12L2 17"
                stroke="rgba(129,140,248,0.4)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <p
              className="text-xs font-medium uppercase tracking-widest mb-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              Modelo cargado
            </p>
            <div className="flex items-center gap-1.5">
              <span
                className="px-1.5 py-0.5 text-xs font-bold rounded"
                style={{
                  background: "rgba(99,102,241,0.2)",
                  color: "#818cf8",
                  fontSize: "10px",
                  letterSpacing: "0.05em",
                }}
              >
                {ext}
              </span>
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "var(--success)",
                  boxShadow: "0 0 6px rgba(34,197,94,0.6)",
                }}
                aria-label="Modelo activo"
              />
            </div>
          </div>
        </div>

        {/* File name */}
        <div className="mb-3">
          <p
            className="text-sm font-semibold truncate"
            style={{ color: "var(--text-primary)" }}
            title={fileName}
          >
            {baseName}
          </p>
          {fileSize && (
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              {formatFileSize(fileSize)}
            </p>
          )}
        </div>

        {/* Controls hint */}
        <div
          className="rounded-lg p-3 mb-3"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p
            className="text-xs font-medium mb-2"
            style={{ color: "var(--text-muted)" }}
          >
            Controles de cámara
          </p>
          <div className="flex flex-col gap-1.5">
            {[
              { icon: "🖱️", label: "Rotar", action: "Clic + arrastrar" },
              { icon: "🔍", label: "Zoom", action: "Rueda del ratón" },
              { icon: "✋", label: "Mover", action: "Clic derecho + arrastrar" },
            ].map((ctrl) => (
              <div key={ctrl.label} className="flex items-center gap-2">
                <span className="text-xs" aria-hidden="true">
                  {ctrl.icon}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                    {ctrl.label}:
                  </span>{" "}
                  {ctrl.action}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reset button */}
        <button
          id="reset-model-button"
          type="button"
          onClick={onReset}
          className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "var(--text-primary)",
            cursor: "pointer",
          }}
          aria-label="Cargar un nuevo modelo 3D"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9.25 13.25a.75.75 0 001.5 0V4.636l2.955 3.129a.75.75 0 001.09-1.03l-4.25-4.5a.75.75 0 00-1.09 0l-4.25 4.5a.75.75 0 101.09 1.03L9.25 4.636v8.614z"
              clipRule="evenodd"
            />
            <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
          </svg>
          Nuevo modelo
        </button>
      </div>
    </div>
  );
}
