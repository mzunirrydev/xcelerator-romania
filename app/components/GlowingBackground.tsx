/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect, useRef, PropsWithChildren } from "react";

// Paleta de colores para el brillo del fondo
const colors = [
  { r: 36, g: 131, b: 147 }, // #248393
  { r: 96, g: 171, b: 118 }, // #60AB76
  { r: 3, g: 94, b: 141 }, // #035E8D
];

export const GlowingBackground = ({ children }: PropsWithChildren) => {
  // Referencia al elemento DOM del fondo para aplicar los estilos
  const glowingBackgroundRef = useRef<HTMLDivElement>(null);

  // Estado para el tiempo de la animación
  const [time, setTime] = useState(0);

  // useEffect para manejar el bucle de la animación
  useEffect(() => {
    let animationFrameId: any;

    const updateAnimation = () => {
      setTime((prevTime) => prevTime + 0.005);
      animationFrameId = requestAnimationFrame(updateAnimation);
    };

    // Iniciar la animación
    updateAnimation();

    // Función de limpieza para cancelar la animación al desmontar el componente
    return () => cancelAnimationFrame(animationFrameId);
  }, []); // El array vacío asegura que este efecto se ejecute solo una vez al montar

  // useEffect para calcular y aplicar los estilos del brillo
  useEffect(() => {
    if (!glowingBackgroundRef.current) return;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const pulse = Math.sin(time * 1.2);
    const finalOpacity = 0.5 + pulse * 0.15;
    const positionX = 50;

    // Lógica para el brillo inferior (más grande)
    const baseWidthBottom = windowWidth * 0.7;
    const widthPulseBottom = Math.sin(time * 0.7) * (windowWidth * 0.1);
    const finalWidthBottom = baseWidthBottom + widthPulseBottom;

    const baseHeightBottom = windowHeight * 0.5;
    const heightPulseBottom = Math.cos(time * 1.1) * (windowHeight * 0.04);
    const finalHeightBottom = baseHeightBottom + heightPulseBottom;

    // Lógica para el brillo superior (más pequeño)
    const baseWidthTop = windowWidth * 0.5;
    const widthPulseTop = Math.sin(time * 0.9) * (windowWidth * 0.08);
    const finalWidthTop = baseWidthTop + widthPulseTop;

    const baseHeightTop = windowHeight * 0.4;
    const heightPulseTop = Math.cos(time * 1.3) * (windowHeight * 0.04);
    const finalHeightTop = baseHeightTop + heightPulseTop;

    const colorCycleSpeed = 0.1;
    const colorProgress = time * colorCycleSpeed;
    const colorIndex = Math.floor(colorProgress) % colors.length;
    const nextColorIndex = (colorIndex + 1) % colors.length;
    const transitionProgress = colorProgress % 1;

    const currentColor = colors[colorIndex];
    const nextColor = colors[nextColorIndex];

    const r = Math.round(
      currentColor.r + (nextColor.r - currentColor.r) * transitionProgress
    );
    const g = Math.round(
      currentColor.g + (nextColor.g - currentColor.g) * transitionProgress
    );
    const b = Math.round(
      currentColor.b + (nextColor.b - currentColor.b) * transitionProgress
    );

    // Se combinan los dos gradientes, uno para el brillo inferior y otro para el superior
    const gradientBottom = `radial-gradient(ellipse ${finalWidthBottom}px ${finalHeightBottom}px at ${positionX}% bottom, rgba(${r}, ${g}, ${b}, ${finalOpacity}) 0%, transparent 70%)`;
    const gradientTop = `radial-gradient(ellipse ${finalWidthTop}px ${finalHeightTop}px at ${positionX}% top, rgba(${r}, ${g}, ${b}, ${finalOpacity}) 0%, transparent 70%)`;

    glowingBackgroundRef.current.style.backgroundImage = `${gradientBottom}, ${gradientTop}`;
  }, [time]); // Este efecto se ejecuta cada vez que 'time' cambia

  return (
    <div className="relative w-screen h-screen overflow-hidden text-white font-sans flex items-center justify-center p-4">
      {/* Contenedor del brillo de fondo */}
      <div
        ref={glowingBackgroundRef}
        className="absolute inset-0 z-[-2] pointer-events-none"
      ></div>

      {/* Contenido principal de la página */}
      {children}
    </div>
  );
};
