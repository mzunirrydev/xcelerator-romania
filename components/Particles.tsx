/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useRef } from "react";

const ParticleCanvas = () => {
  const canvasRef = useRef<any>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; // Exit if canvas ref is not available

    const ctx = canvas.getContext("2d");

    let particles: any[] = [];
    let edgeParticles: any[] = [];

    const particleCount = 600;
    const particleColorBlue = "rgba(0, 191, 255, 0.7)";
    const particleColorGreen = "#258D74";
    const maxParticleRadius = 3.5;
    const minParticleRadius = 0.5;
    const smallParticleRatio = 0.85;
    const particleSpeed = 0.5;

    const edgeParticleCount = 80;
    const edgeMaxParticleRadius = 5;
    const edgeMinParticleRadius = 2;
    const edgeParticleSpeed = 0.2;
    const edgeParticleColorBlue = "rgba(0, 191, 255, 0.35)";
    const edgeParticleColorGreen = "rgba(37, 141, 116, 0.35)";
    const edgeBlurAmount = 2;

    function calculateInitialRadius() {
      let radius;
      if (Math.random() < smallParticleRatio) {
        radius =
          Math.random() *
            (minParticleRadius +
              (maxParticleRadius - minParticleRadius) * 0.3 -
              minParticleRadius) +
          minParticleRadius;
      } else {
        radius =
          Math.random() *
            (maxParticleRadius -
              (minParticleRadius +
                (maxParticleRadius - minParticleRadius) * 0.3)) +
          (minParticleRadius + (maxParticleRadius - minParticleRadius) * 0.3);
      }
      return Math.max(minParticleRadius, Math.min(maxParticleRadius, radius));
    }

    function initParticles() {
      particles = [];
      const yMinBound = 0.2 * canvas.height;
      const yMaxBound = 0.8 * canvas.height;
      const yRangeBound = yMaxBound - yMinBound;

      for (let i = 0; i < particleCount; i++) {
        const randY = (Math.random() + Math.random()) / 2;
        const y = randY * yRangeBound + yMinBound;
        const x = Math.random() * canvas.width;
        const initialRadius = calculateInitialRadius();
        const vx = (Math.random() - 0.5) * particleSpeed;
        const vy = (Math.random() - 0.5) * particleSpeed;
        const color = i % 2 === 0 ? particleColorBlue : particleColorGreen;

        particles.push({
          x,
          y,
          initialRadius: initialRadius,
          radius: initialRadius,
          vx,
          vy,
          color,
        });
      }
    }

    function initEdgeParticles() {
      edgeParticles = [];
      const yMinBound = 0.2 * canvas.height;
      const yMaxBound = 0.8 * canvas.height;

      for (let i = 0; i < edgeParticleCount; i++) {
        let y;
        if (Math.random() < 0.5) {
          y = Math.random() * yMinBound;
        } else {
          y = Math.random() * (canvas.height - yMaxBound) + yMaxBound;
        }

        const x = Math.random() * canvas.width;
        const radius =
          Math.random() * (edgeMaxParticleRadius - edgeMinParticleRadius) +
          edgeMinParticleRadius;
        const vx = (Math.random() - 0.5) * edgeParticleSpeed;
        const vy = (Math.random() - 0.5) * edgeParticleSpeed;
        const initialOpacity = 0.2 + Math.random() * 0.1;
        const color =
          i % 2 === 0 ? edgeParticleColorBlue : edgeParticleColorGreen;

        edgeParticles.push({
          x,
          y,
          radius,
          vx,
          vy,
          color: color,
          opacity: initialOpacity,
        });
      }
    }

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      initEdgeParticles();
    }

    function drawParticle(particle: any) {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.fill();
    }

    function updateParticles() {
      const yMinBound = 0.2 * canvas.height;
      const yMaxBound = 0.8 * canvas.height;
      const yRangeBound = yMaxBound - yMinBound;
      const shrinkZoneHeight = 0.05 * canvas.height;
      const yShrinkStartTop = yMinBound + shrinkZoneHeight;
      const yShrinkEndTop = yMinBound;
      const yShrinkStartBottom = yMaxBound - shrinkZoneHeight;
      const yShrinkEndBottom = yMaxBound;

      // Update and draw central particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 - p.initialRadius) p.x = canvas.width + p.initialRadius;
        if (p.x > canvas.width + p.initialRadius) p.x = 0 - p.initialRadius;

        let currentRadius = p.initialRadius;
        if (p.y < yShrinkStartTop && p.y > yShrinkEndTop) {
          const progress =
            (yShrinkStartTop - p.y) / (yShrinkStartTop - yShrinkEndTop);
          currentRadius = p.initialRadius * (1 - progress);
        } else if (p.y > yShrinkStartBottom && p.y < yShrinkEndBottom) {
          const progress =
            (p.y - yShrinkStartBottom) /
            (yShrinkEndBottom - yShrinkStartBottom);
          currentRadius = p.initialRadius * (1 - progress);
        } else if (p.y <= yShrinkEndTop || p.y >= yShrinkEndBottom) {
          currentRadius = 0;
        }

        currentRadius = Math.max(0, currentRadius);

        if (currentRadius < 0.1) {
          p.x = Math.random() * canvas.width;
          const randY = (Math.random() + Math.random()) / 2;
          p.y = randY * yRangeBound + yMinBound;
          p.vx = (Math.random() - 0.5) * particleSpeed;
          p.vy = (Math.random() - 0.5) * particleSpeed;
          p.initialRadius = calculateInitialRadius();
          p.radius = p.initialRadius;
        } else {
          p.radius = currentRadius;
        }

        const centerY = canvas.height / 2;
        const distanceY = Math.abs(p.y - centerY);
        const maxDistance = canvas.height / 2;
        let opacity = 1 - (distanceY / maxDistance) ** 2;
        opacity = Math.max(0.05, Math.min(1, opacity));

        ctx.globalAlpha = opacity;
        drawParticle(p);
        ctx.globalAlpha = 1;
      }

      // Update and draw edge particles
      ctx.save();
      ctx.filter = `blur(${edgeBlurAmount}px)`;
      for (let i = 0; i < edgeParticles.length; i++) {
        const p = edgeParticles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 - p.radius) p.x = canvas.width + p.radius;
        if (p.x > canvas.width + p.radius) p.x = 0 - p.radius;

        const marginTopLimit = 0.2 * canvas.height;
        const marginBottomLimit = 0.8 * canvas.height;

        if (
          p.y < 0 - p.radius ||
          p.y > canvas.height + p.radius ||
          (p.y >= marginTopLimit && p.y <= marginBottomLimit)
        ) {
          if (Math.random() < 0.5) {
            p.y = Math.random() * marginTopLimit;
          } else {
            p.y =
              Math.random() * (canvas.height - marginBottomLimit) +
              marginBottomLimit;
          }
          p.x = Math.random() * canvas.width;
          p.vx = (Math.random() - 0.5) * edgeParticleSpeed;
          p.vy = (Math.random() - 0.5) * edgeParticleSpeed;
        }

        ctx.globalAlpha = p.opacity;
        drawParticle(p);
      }
      ctx.restore();
    }

    let animationFrameId: any;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      updateParticles();
      animationFrameId = requestAnimationFrame(animate);
    };

    // Initial setup and event listeners
    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    // Cleanup function for useEffect
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []); // The empty dependency array ensures this runs once on mount

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: "block",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
      }}
    />
  );
};

export default ParticleCanvas;
