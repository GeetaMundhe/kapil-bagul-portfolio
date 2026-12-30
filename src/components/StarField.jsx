

import { useEffect, useRef, useState } from "react";

function StarField({
  density = 1,
  color = "#fff8ec",
  twinkle = true
}) {
  const canvasRef = useRef(null);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const height = Math.max(1, window.innerHeight);
      const progress = Math.min(
        Math.max((window.scrollY - 1.8 * height) / (1.2 * height), 0),
        1
      );

      setOpacity(1 - progress * 0.85);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let timeoutId;

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    let stars = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.floor(
        (window.innerWidth * window.innerHeight / 4200) * density
      );

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.3 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0018 + 0.0004,
        big: Math.random() < 0.06
      }));
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches || !twinkle;

    const drawStars = (time) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      stars.forEach((star) => {
        const alpha = twinkle
          ? star.alpha * (
              0.45 + 0.55 * Math.sin(time * star.speed + star.phase)
            )
          : star.alpha;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;

        if (star.big) {
          const glow = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, 6
          );

          glow.addColorStop(0, color);
          glow.addColorStop(1, "rgba(0,0,0,0)");

          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(star.x, star.y, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = color;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    const animate = (time) => {
      drawStars(time);

      if (!reducedMotion) {
        timeoutId = setTimeout(() => {
          animationId = requestAnimationFrame(animate);
        }, 1000 / 30);
      }
    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(timeoutId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [density, color, twinkle]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        opacity,
        transition: "opacity 0.4s ease-out"
      }}
    />
  );
}

export default StarField;
