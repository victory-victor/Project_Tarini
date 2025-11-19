import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CircularGallery from '../../animations/CircularGallery';
import SplitText from '../../animations/SplitText';

gsap.registerPlugin(ScrollTrigger);

const Drivers = () => {
  const containerRef = useRef(null);
  const galleryRef = useRef(null);
  const [scrollLength, setScrollLength] = useState(0);

  useEffect(() => {
    if (!galleryRef.current || !galleryRef.current.getTotalScroll) return;

    const totalScroll = galleryRef.current.getTotalScroll(); // This is the full scroll width
    if (!totalScroll) return;

    const scrollLengthPx = totalScroll * 40; // Scale it for smoother vertical scrolling
    setScrollLength(scrollLengthPx);

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: `+=${scrollLengthPx}`, // Dynamically based on gallery width
      scrub: true,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        if (galleryRef.current && galleryRef.current.setScrollProgress) {
          galleryRef.current.setScrollProgress(progress);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [scrollLength]);

  return (
    <div ref={containerRef} className="w-full h-screen bg-black overflow-hidden">
      <div className="h-50 text-center absolute top-0 w-full">
          <SplitText
            text="OUR EXPERT DRIVERS"
            className="text-white text-9xl font-[Delight] tracking-tighter italic w-full mt-15"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            // onLetterAnimationComplete={handleAnimationComplete}
          />
        </div>
      <div className='mt-15 z-100' style={{ height: '100%', position: 'relative' }}>
        <CircularGallery
          className=''
          ref={galleryRef}
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollEase={0.02}
          externalScroll={true}
        />
      </div>
    </div>
  );
};

export default Drivers;
