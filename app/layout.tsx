import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Model Viewer — Visualizador Interactivo de Modelos 3D",
  description:
    "Carga y visualiza modelos 3D en formato GLB/GLTF con materiales PBR, texturas completas y controles de cámara interactivos. Tecnología WebGL de alta calidad.",
  keywords: ["3D viewer", "GLB", "GLTF", "WebGL", "Three.js", "modelo 3D"],
  authors: [{ name: "3D Model Viewer" }],
  openGraph: {
    title: "3D Model Viewer",
    description: "Visualizador interactivo de modelos 3D con materiales PBR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
