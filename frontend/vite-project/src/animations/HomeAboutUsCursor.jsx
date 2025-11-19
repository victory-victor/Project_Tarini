import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Car from '../assets/images/Car.png'

const HomeAboutUsCursor = () => {
  const cursorRef = useRef(null);
  const imageRef = useRef(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        rotation: 5,
        duration: 0.5,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: '50% 50%',
      });
    }
  }, []);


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
    const section = document.getElementById('home-about');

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
        fixed top-0 left-0 w-64 h-24 rounded-full 
        pointer-events-none z-[95] 
        -translate-x-1/2 -translate-y-1/2 
        transition-opacity duration-200 mix-blend-darken
        ${visible ? 'opacity-100' : 'opacity-0'}
      `}
    >
      <img
        ref={imageRef}
        className='h-full w-full object-cover'
        src={Car}
        alt=""
      />

    </div>
  );
};

export default HomeAboutUsCursor;
