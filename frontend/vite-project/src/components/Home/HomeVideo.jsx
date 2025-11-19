import React, { useEffect, useRef } from 'react';
import Video from '../../assets/videos/Tarini.mp4';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomeVideoCursor from '../../animations/HomeVideoCursor';

gsap.registerPlugin(ScrollTrigger);

const HomeVideo = () => {
  const transparentRef = useRef(null);

  useEffect(() => {
    gsap.to(transparentRef.current, {
      scale: 2.5,
      duration: 1.5,
      delay: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#home-video-section",
        start: "top 65%",
        end: "top -30%",
        scrub: 1,
        // markers: true,
      }
    });
  }, []);

  return (
    <div id="home-video-section" className="relative h-[110vh] w-full overflow-hidden">
      <HomeVideoCursor/>
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-[1]"
        autoPlay
        loop
        muted
        src={Video}
      />
      <div
        ref={transparentRef}
        className="absolute top-1/2 left-1/2 h-[80vh] w-[40vw] bg-transparent transform -translate-x-1/2 -translate-y-1/2 scale-100 z-[2] overflow-hidden pointer-events-none shadow-[0_0_0_9999px_rgb(255,255,255)]"
      ></div>
    </div>
  );
};

export default HomeVideo;
