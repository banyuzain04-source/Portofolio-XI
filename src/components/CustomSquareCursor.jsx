import React, { useEffect, useRef, useState } from 'react';

export default function CustomSquareCursor() {
  const cursorRef = useRef(null);
  const pointerPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const rafId = useRef(null);

  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'button' | 'link' | 'card'
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canUseCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReducedMotion || !canUseCustomCursor) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const detectVariant = (target) => {
      if (!target || typeof target.closest !== 'function') return 'default';
      if (target.closest('a')) return 'link';
      if (target.closest('button, [role="button"]')) return 'button';
      if (target.closest('.project-card')) return 'card';
      return 'default';
    };

    const handleMouseMove = (e) => {
      pointerPos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
      setCursorVariant(detectVariant(e.target));
    };

    const handleMouseOver = (e) => {
      setCursorVariant(detectVariant(e.target));
    };

    const handleMouseDown = () => {
      setIsPressed(true);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const updateCursorPosition = () => {
      // Interpolasi halus agar gerak cursor responsif tanpa lag
      const ease = 0.28;
      currentPos.current.x += (pointerPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (pointerPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = window.requestAnimationFrame(updateCursorPosition);
    };

    rafId.current = window.requestAnimationFrame(updateCursorPosition);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId.current) {
        window.cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  // Menentukan ukuran dan warna kotak sesuai interaksi
  let sizePx = 10; // Default: kotak kecil 10px (di antara 9-12px)
  let bgColor = '#171717';
  let borderStyle = 'none';

  if (cursorVariant === 'button') {
    sizePx = 16;
    bgColor = '#171717';
  } else if (cursorVariant === 'link') {
    sizePx = 14;
    bgColor = '#FFD943';
    borderStyle = '2px solid #171717';
  } else if (cursorVariant === 'card') {
    sizePx = 18;
    bgColor = '#171717';
  }

  const pressScale = isPressed ? 0.72 : 1;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-square-cursor"
      style={{
        opacity: isVisible ? 1 : 0,
        transition:
          'width 150ms ease, height 150ms ease, background-color 150ms ease, opacity 120ms ease',
      }}
    >
      <div
        style={{
          width: `${sizePx}px`,
          height: `${sizePx}px`,
          backgroundColor: bgColor,
          border: borderStyle,
          borderRadius: '2px',
          transform: `scale(${pressScale})`,
          transition: 'transform 110ms ease, width 150ms ease, height 150ms ease, background-color 150ms ease',
        }}
      />
    </div>
  );
}