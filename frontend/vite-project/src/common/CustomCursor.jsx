import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        delay: 0.01,
        ease: 'none',
      });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  useEffect(() => {
    const interactiveElements = document.querySelectorAll('button, a');

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorRef.current, { scale: 1.5, duration: 0.2 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursorRef.current, { scale: 1, duration: 0.2 });
      });
    });

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', () => {});
        el.removeEventListener('mouseleave', () => {});
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="
        w-4 h-4 
        fixed top-0 left-0 
        rounded-full 
        pointer-events-none 
        z-[9999] 
        -translate-x-1/2 -translate-y-1/2 
        mix-blend-difference 
        bg-white"
    />
  );
};

export default CustomCursor;
