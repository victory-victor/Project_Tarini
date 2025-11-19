// HomeVideoCursor.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const HomeVideoCursor = () => {
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;

    const moveCursor = (e) => {
      if (!visible) return;
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        delay: 0.1,
        ease: 'none',
      });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [visible]);

  useEffect(() => {
    const section = document.getElementById('home-video-section');

    const showCursor = () => setVisible(true);
    const hideCursor = () => setVisible(false);

    section.addEventListener('mouseenter', showCursor);
    section.addEventListener('mouseleave', hideCursor);

    return () => {
      section.removeEventListener('mouseenter', showCursor);
      section.removeEventListener('mouseleave', hideCursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`
        fixed top-0 left-0 w-40 h-5 flex justify-center items-center rounded-full 
        pointer-events-none z-[95] font-[Canopee] font-bold tracking-wider
        -translate-x-[70%] -translate-y-[70%] 
        transition-opacity duration-200 
       text-white
        ${visible ? 'opacity-100' : 'opacity-0'}
      `}
    >Start your journey</div>
  );
};

export default HomeVideoCursor;
