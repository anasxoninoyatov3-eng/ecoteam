import React, { useEffect, useState, useRef } from 'react';

export default function EcoCursor() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const particlesRef = useRef([]);
  const canvasRef = useRef(null);
  
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Canvas setup for leaf particles
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Spawn leaf particles periodically on movement
      if (Math.random() < 0.35) {
        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          size: Math.random() * 4 + 2,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: -Math.random() * 1.2 - 0.5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.1,
          opacity: 1,
          color: Math.random() > 0.5 ? '#00e676' : '#69f0ae'
        });
      }

      // Check if hovering over interactive elements
      const target = e.target;
      const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], .glass-panel, .glass-pill, .cursor-pointer, .interactive-hover');
      setIsHovered(!!isInteractive);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Render loop
    const render = () => {
      // Lerp ring towards mouse
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      // Draw particle trail
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.opacity -= 0.025;

        if (p.opacity <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Draw leaf shape
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 1.5);
        ctx.quadraticCurveTo(p.size, -p.size * 0.5, 0, p.size * 1.5);
        ctx.quadraticCurveTo(-p.size, -p.size * 0.5, 0, -p.size * 1.5);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null; // Disable on touch screens
  }

  return (
    <>
      {/* Particle canvas overlay */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
      />

      {/* Main Cursor Dot (Leaf Icon) */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[10000] transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`relative flex items-center justify-center transition-transform duration-200 ${
            isClicked ? 'scale-75' : isHovered ? 'scale-125' : 'scale-100'
          }`}
        >
          {/* Glowing Green Core */}
          <div className="w-3.5 h-3.5 rounded-full bg-[#00e676] shadow-[0_0_12px_#00e676,0_0_24px_#00ff87]" />
          
          {/* Leaf Sprout SVG overlay on cursor */}
          <svg
            className={`absolute -top-3 -right-2 w-4 h-4 text-[#00ff87] transition-all duration-300 ${
              isHovered ? 'rotate-12 scale-125 text-[#00e676]' : '-rotate-12'
            }`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M17 8C8 10 59 16.17 3.83 12 1.5 12 1.5 13.83 3.83 16.17 5 18 8 20 17 20C17 11 17 8 17 8Z" opacity="0.8" />
            <path d="M12 3C6 3 2 7.5 2 13C2 18.5 6.5 21 12 21C14.5 21 19.5 19.5 21.5 16C17 16 13.5 13 12 3Z" />
          </svg>
        </div>
      </div>

      {/* Outer Halo / Ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[9999] transition-all duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`rounded-full border transition-all duration-300 flex items-center justify-center ${
            isHovered
              ? 'w-14 h-14 border-[#00e676] bg-[#00e676]/15 shadow-[0_0_25px_rgba(0,230,118,0.5)] scale-110'
              : isClicked
              ? 'w-8 h-8 border-[#00ff87] bg-[#00ff87]/30 scale-90'
              : 'w-10 h-10 border-[#00e676]/60 bg-transparent shadow-[0_0_10px_rgba(0,230,118,0.2)]'
          }`}
        >
          {isHovered && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff87] animate-ping" />
          )}
        </div>
      </div>
    </>
  );
}
