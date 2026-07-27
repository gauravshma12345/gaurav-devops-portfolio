"use client";

import { useEffect, useRef } from "react";

type Point = {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
};

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let points: Point[] = [];

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count =
        window.innerWidth < 768
          ? 35
          : Math.min(95, Math.floor(rect.width / 14));

      points = Array.from({ length: count }, () => {
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;

        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
        };
      });
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      ctx.clearRect(0, 0, width, height);

      const lightMode =
        document.documentElement.classList.contains("light-theme");

      const lineColor = lightMode ? "21,149,108" : "31,213,154";
      const dotColor = lightMode ? "#15956c" : "#1fd59a";

      for (const point of points) {
        point.baseX += point.vx;
        point.baseY += point.vy;

        if (point.baseX <= 0 || point.baseX >= width) {
          point.vx *= -1;
        }

        if (point.baseY <= 0 || point.baseY >= height) {
          point.vy *= -1;
        }

        let targetX = point.baseX;
        let targetY = point.baseY;

        if (mouse.active) {
          const dx = mouse.x - point.x;
          const dy = mouse.y - point.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const attractionRadius = 180;

          if (distance < attractionRadius && distance > 0) {
            const force = (1 - distance / attractionRadius) * 0.075;

            targetX += dx * force;
            targetY += dy * force;
          }
        }

        point.x += (targetX - point.x) * 0.045;
        point.y += (targetY - point.y) * 0.045;
      }

      const maxDistance = window.innerWidth < 768 ? 105 : 145;

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity =
              (1 - distance / maxDistance) * (lightMode ? 0.22 : 0.28);

            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.strokeStyle = `rgba(${lineColor},${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (mouse.active) {
        for (const point of points) {
          const dx = mouse.x - point.x;
          const dy = mouse.y - point.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 190) {
            const opacity = (1 - distance / 190) * 0.55;

            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(point.x, point.y);
            ctx.strokeStyle = `rgba(${lineColor},${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
      }

      for (const point of points) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.globalAlpha = lightMode ? 0.55 : 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationFrame = requestAnimationFrame(draw);
    };

    resize();

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particleNetwork"
      aria-hidden="true"
    />
  );
}
