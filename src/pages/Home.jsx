import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { contactInfo } from '../data/data';

// Scene colours for each theme
const palettes = {
  synthwave: {
    sky: ['#0d0221', '#2a0a45', '#0d0221'],
    sun: ['#ffb45e', '#ee4c7c', '#a10fd1'],
    stripe: '#1c0536',
    floor: '#0d0221',
    grid: 'rgba(255, 0, 255, 0.35)',
  },
  ocean: {
    sky: ['#06121f', '#0d2a45', '#06121f'],
    sun: ['#e8f6ff', '#7cc4f5', '#3b6fd8'],
    stripe: '#0b2138',
    floor: '#06121f',
    grid: 'rgba(96, 180, 255, 0.35)',
  },
};

const emailHref = contactInfo.find((c) => c.label === 'Email')?.href;

const Home = ({ scrollToSection }) => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const colors = palettes[theme];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, animationId;

    const setCanvasSize = () => {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
    };
    setCanvasSize();

    let gridOffset = 0;

    // Draw the sun
    const drawSun = () => {
      const narrow = w < 1024;
      const radius = narrow ? w * 0.22 : Math.min(w * 0.2, h * 0.36);
      const sunX = w * (narrow ? 0.82 : 0.74);
      const sunY = narrow ? Math.max(h * 0.22, radius + 80) : h * 0.72 - radius * 0.45; // above the name, clear of the menu

      const gradient = ctx.createLinearGradient(0, sunY - radius, 0, sunY + radius);
      colors.sun.forEach((color, i) => gradient.addColorStop(i / 2, color));

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Stripes get thicker towards the bottom, like a cassette-era sunset
      ctx.save();
      ctx.clip(); // keep the stripes inside the sun
      ctx.fillStyle = colors.stripe;
      for (let i = 0; i < 7; i++) {
        ctx.fillRect(sunX - radius, sunY - radius * 0.2 + i * radius * 0.16, radius * 2, 2 + i * 1.6);
      }
      ctx.restore();
    };

    // Draw 3D perspective grid
    const gridSpacing = 100;
    const draw3DGrid = () => {
      const horizonY = h * 0.72 - 42; // farthest grid line meets the edge of the floor
      const vanishingPointX = w / 2;
      const vanishingPointY = horizonY;

      const fov = 300; // focal length for perspective

      const gridDepth = 2000; // how far grid extends into z space
      const numLines = Math.floor(gridDepth / gridSpacing);

      const referenceHeight = 1080;
      const baseSpeed = 1.5;
      const speed = baseSpeed * (h / referenceHeight);
      gridOffset += speed;
      if (gridOffset > gridSpacing) {
        gridOffset -= gridSpacing;
      }

      // Draw horizontal lines in perspective
      for (let i = 1; i < numLines; i++) {
        const z = i * gridSpacing - gridOffset;
        if (z <= 0) continue;

        const scale = fov / z;

        const y = vanishingPointY + scale * 275; // ground offset below horizon

        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw vertical lines in perspective
      const referenceWidth = 1920;
      const baseNumVertical = 65; // tuned for 1920 width
      const numVertical = Math.round(baseNumVertical * (w / referenceWidth));

      for (let i = -numVertical; i <= numVertical; i++) {
        const xWorld = i * gridSpacing;

        const p0 = project3D(xWorld, gridSpacing - gridOffset, fov, vanishingPointX, vanishingPointY);
        const p1 = project3D(xWorld, gridDepth, fov, vanishingPointX, vanishingPointY);

        if (!p0 || !p1) continue;

        if (
          (p0.x < 0 && p1.x < 0) ||
          (p0.x > w && p1.x > w)
        ) {
          continue;
        }

        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
    };

    function project3D(x, z, fov, cx, cy) {
      if (z <= 0) return null;
      const scale = fov / z;
      return {
        x: cx + x * scale,
        y: cy + scale * 300,
      };
    }

    let lastTime = performance.now();
    const draw = (now = performance.now()) => {
      const deltaTime = (now - lastTime) / 1000; // seconds
      lastTime = now;

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      colors.sky.forEach((color, i) => sky.addColorStop(i / 2, color));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      drawSun();

      // The floor hides the lower part of the sun
      ctx.fillStyle = colors.floor;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);

      // slower speed
      const speed = 2; // units per second
      gridOffset += speed * deltaTime;
      if (gridOffset > gridSpacing) gridOffset -= gridSpacing;

      draw3DGrid();

      if (!still) animationId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      setCanvasSize();
      if (still) draw();
    };
    window.addEventListener('resize', handleResize);

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [theme]);

  const accent = theme === 'synthwave' ? 'text-pink-400' : 'text-sky-300';
  const button = theme === 'synthwave' ? 'before:bg-pink-600 hover:before:bg-pink-500 text-white' : 'before:bg-sky-300 hover:before:bg-sky-200 text-[#06121f]';

  return (
    <section id="home" className="min-h-screen flex items-center relative pt-16 overflow-hidden">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="max-w-2xl">
          <h1 className="hero-in font-display font-extrabold uppercase leading-[0.88] text-[#fff1dc] text-[clamp(4rem,22vw,4.5rem)] sm:text-8xl xl:text-9xl">
            Ni Wayan
            <span className={`block ${accent}`}>Devina<br />Maharani</span>
          </h1>
          <p style={{ animationDelay: '200ms' }} className="hero-in mt-6 font-display font-medium text-xl md:text-2xl text-gray-200">
            Automation Engineer, AI Engineer, and Full-Stack Developer
          </p>
          <div style={{ animationDelay: '400ms' }} className="hero-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 font-display font-semibold text-xl">
            <button
              onClick={() => scrollToSection('portfolio')}
              className={`slant px-7 py-3 font-semibold ${button}`}
            >
              See my projects
            </button>
            <a href={emailHref} className="text-[#fff1dc] underline underline-offset-8 decoration-2 hover:no-underline">
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
