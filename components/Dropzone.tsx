"use client";

import React, { useCallback, useRef, useState } from "react";

interface DropzoneProps {
  onFileSelected: (file: File) => void;
}

export default function Dropzone({ onFileSelected }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragError, setDragError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    const ext = file.name.toLowerCase().split(".").pop();
    if (ext !== "glb" && ext !== "gltf") {
      setDragError("Solo se aceptan archivos .glb y .gltf");
      setTimeout(() => setDragError(null), 3000);
      return false;
    }
    return true;
  };

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setDragError(null);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length === 0) return;

      const file = files[0];
      if (validateFile(file)) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && validateFile(file)) {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto px-4 animate-fade-in">
      {/* Logo / Icon header */}
      <div className="mb-8 text-center">
        <div
          className="w-20 h-20 mx-auto mb-4 rounded-2xl flex items-center justify-center animate-float"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(129,140,248,0.1) 100%)",
            border: "1px solid rgba(99,102,241,0.3)",
            boxShadow: "0 0 40px rgba(99,102,241,0.15)",
          }}
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="w-10 h-10"
            aria-hidden="true"
          >
            <path
              d="M24 4L44 14V34L24 44L4 34V14L24 4Z"
              stroke="rgba(99,102,241,0.8)"
              strokeWidth="2"
              fill="rgba(99,102,241,0.08)"
            />
            <path
              d="M24 4L24 24M24 24L44 14M24 24L4 14M24 24L24 44M24 24L44 34M24 24L4 34"
              stroke="rgba(129,140,248,0.5)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <circle cx="24" cy="24" r="4" fill="rgba(99,102,241,0.9)" />
          </svg>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold mb-2 glow-text"
          style={{ color: "var(--text-primary)" }}
        >
          3D Model Viewer
        </h1>
        <p style={{ color: "var(--text-secondary)" }} className="text-base">
          Visualiza tus modelos GLB/GLTF con materiales PBR completos
        </p>
      </div>

      {/* Dropzone area */}
      <div
        id="dropzone-area"
        role="button"
        tabIndex={0}
        aria-label="Zona de carga de modelos 3D. Arrastra un archivo GLB o GLTF aquí o haz clic para seleccionar."
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
        onKeyDown={(e) => e.key === "Enter" && handleClick()}
        className="w-full cursor-pointer transition-all duration-300 ease-out"
        style={{
          padding: "3px",
          borderRadius: "20px",
          background: isDragging
            ? "linear-gradient(135deg, #6366f1, #818cf8, #a78bfa, #6366f1)"
            : "transparent",
          backgroundSize: "200% 200%",
        }}
      >
        <div
          className="w-full transition-all duration-300"
          style={{
            background: isDragging
              ? "rgba(99,102,241,0.08)"
              : "rgba(255,255,255,0.02)",
            borderRadius: "18px",
            border: isDragging
              ? "2px dashed rgba(99,102,241,0.7)"
              : "2px dashed rgba(255,255,255,0.1)",
            padding: "3rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.25rem",
          }}
        >
          {/* Upload icon */}
          <div
            className="transition-transform duration-300"
            style={{
              transform: isDragging ? "scale(1.1) translateY(-4px)" : "scale(1)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: isDragging
                  ? "rgba(99,102,241,0.25)"
                  : "rgba(255,255,255,0.05)",
                border: isDragging
                  ? "1px solid rgba(99,102,241,0.5)"
                  : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-8 h-8"
                aria-hidden="true"
              >
                <path
                  d="M12 15V3M12 3L8 7M12 3L16 7"
                  stroke={isDragging ? "#818cf8" : "#64748b"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 15V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V15"
                  stroke={isDragging ? "#818cf8" : "#64748b"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div className="text-center">
            {isDragging ? (
              <p
                className="text-lg font-semibold"
                style={{ color: "#818cf8" }}
              >
                ¡Suelta el archivo aquí!
              </p>
            ) : (
              <>
                <p
                  className="text-base font-medium mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  Arrastra y suelta tu modelo 3D
                </p>
                <p
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  o haz clic para seleccionar un archivo
                </p>
              </>
            )}
          </div>

          {/* Format badges */}
          <div className="flex gap-2">
            {[".glb", ".gltf"].map((fmt) => (
              <span
                key={fmt}
                className="px-3 py-1 text-xs font-semibold rounded-full"
                style={{
                  background: "rgba(99,102,241,0.12)",
                  border: "1px solid rgba(99,102,241,0.25)",
                  color: "#818cf8",
                  letterSpacing: "0.05em",
                }}
              >
                {fmt.toUpperCase()}
              </span>
            ))}
          </div>

          {/* Error message */}
          {dragError && (
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
              style={{
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#f87171",
              }}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4 flex-shrink-0"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
              {dragError}
            </div>
          )}
        </div>
      </div>

      {/* Classic button */}
      <button
        id="upload-button"
        type="button"
        onClick={handleClick}
        className="mt-4 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, #6366f1, #7c3aed)",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 24px rgba(99,102,241,0.35)",
        }}
      >
        <span className="flex items-center gap-2">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path d="M9.25 13.25a.75.75 0 001.5 0V4.636l2.955 3.129a.75.75 0 001.09-1.03l-4.25-4.5a.75.75 0 00-1.09 0l-4.25 4.5a.75.75 0 101.09 1.03L9.25 4.636v8.614z" />
            <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
          </svg>
          Seleccionar archivo
        </span>
      </button>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        id="file-input"
        type="file"
        accept=".glb,.gltf"
        className="hidden"
        onChange={handleInputChange}
        aria-label="Seleccionar archivo 3D"
      />
    </div>
  );
}
