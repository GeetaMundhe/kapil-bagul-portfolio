
import { useEffect, useRef } from "react";

function CometTrail({
  color = "#f5f1e8",
  enabled = true
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let runningFrame = 0;
    let lastFrameTime = 0;
    let points = [];
    let opacity = 1;

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    const state = {
      x: -9999,
      y: -9999,
      last: 0
    };

    const resize = () => {
      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const requestDraw = () => {
      if (!runningFrame) {
        if (lastFrameTime) {
          const elapsed = performance.now() - lastFrameTime;

          points.forEach((point) => {
            point.time += elapsed;
          });

          lastFrameTime = 0;
        }

        runningFrame = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (event) => {
      state.x = event.clientX;
      state.y = event.clientY;
      requestDraw();
    };

    const draw = (time) => {
      runningFrame = 0;

      if (state.x > -1000 && time - state.last > 12) {
        points.push({
          x: state.x,
          y: state.y,
          time
        });

        state.last = time;
      }

      points = points.filter(
        (point) => time - point.time < 900
      );

      const shouldShow =
        document.documentElement.getAttribute("data-comet-state") !== "gone" &&
        !document.querySelector(
          ".comet-lift:hover, .comet-lift:focus-visible"
        );

      opacity += ((shouldShow ? 1 : 0) - opacity) * 0.18;

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );

      // Draw only the soft comet glow.
      // No connecting line between mouse positions.
      if (opacity >= 0.02 && points.length > 0) {
        const latest = points[points.length - 1];

        const gradient = ctx.createRadialGradient(
          latest.x,
          latest.y,
          0,
          latest.x,
          latest.y,
          28
        );

        gradient.addColorStop(0, color);
        gradient.addColorStop(0.4, color + "55");
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        ctx.globalAlpha = 0.85 * opacity;
        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.arc(
          latest.x,
          latest.y,
          28,
          0,
          Math.PI * 2
        );

        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (
        points.length > 0 ||
        Math.abs((shouldShow ? 1 : 0) - opacity) > 0.001
      ) {
        runningFrame = requestAnimationFrame(draw);
      } else {
        lastFrameTime = time;
      }
    };

    const events = [
      "mouseover",
      "mouseout",
      "focusin",
      "focusout"
    ];

    events.forEach((event) => {
      document.addEventListener(event, requestDraw, {
        passive: true
      });
    });

    const observer = new MutationObserver(requestDraw);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-comet-state"]
    });

    resize();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(runningFrame);

      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);

      events.forEach((event) => {
        document.removeEventListener(event, requestDraw);
      });

      observer.disconnect();
    };
  }, [color, enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 100,
        mixBlendMode: "screen"
      }}
    />
  );
}

export default CometTrail;
