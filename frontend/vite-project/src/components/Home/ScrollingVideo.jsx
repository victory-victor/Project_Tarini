import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "../../animations/SplitText";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollingVideo() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    const frameCount = 715; // ✅ Total number of frames
    const fps = 30;
    const videoDurationInSeconds = frameCount / fps; // ≈ 23.83s

    const currentFrame = (index) =>
      `/src/assets/frames/frame_${String(index).padStart(4, "0")}.jpg`;

    const images = [];
    const imageSeq = { frame: 0 };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i + 1);
      images.push(img);
    }

    images[0].onload = () => {
      context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
    };

    // ✅ Slower scroll speed by increasing scroll distance (2x slower)
    const scrollDuration = Math.ceil(videoDurationInSeconds * 60 * 2); // ~2860vh

    gsap.to(imageSeq, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: `+=${scrollDuration}vh`,
        scrub: true,
        pin: true,
      },
      onUpdate: () => {
        render();
      },
    });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: `+=${scrollDuration}vh`,
      onEnter: () => {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.5 });
      },
      // onLeave: () => {
      //   gsap.to(containerRef.current, { opacity: 0, duration: 0.5 });
      // },
      onEnterBack: () => {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.5 });
      },
      onLeaveBack: () => {
        gsap.to(containerRef.current, { opacity: 0, duration: 0.5 });
      },
    });

    gsap.fromTo(
      textRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: 0.01,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          scrub: 1,
        },
      }
    );

    function render() {
      const img = images[imageSeq.frame];
      if (img) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    }

    gsap.set(containerRef.current, { opacity: 0 });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="bg-black"
      ref={containerRef}
      style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        color: "#fff",
      }}
    >
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        style={{
          width: "100%",
          height: "100vh",
          objectFit: "cover",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      />

      <div
        ref={textRef}
        style={{
          position: "absolute",
          top: "25%",
          left: "8%",
          maxWidth: "600px",
          padding: "1rem",
          textAlign: "left",
        }}
      >
        <h1
          className="tracking-tight font-[Delight] leading-[1]"
          style={{
            fontSize: "5vw",
            fontWeight: 800,
            marginBottom: "1rem",
            textShadow: "0 4px 20px rgba(0,0,0,0.4)",
          }}
        >
          Safe Rides for Women, Anytime.
        </h1>
        <p
          className="font-[font] tracking-tight italic text-zinc-100"
          style={{
            fontSize: "1.25rem",
            fontWeight: 400,
            marginBottom: "1.5rem",
            textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          }}
        >
          Book a ride you can trust — designed with women's safety in mind.
          Fast. Private. Reliable.
        </p>
        <a href="/passenger-login">
          <button
            className="bg-amber-300 text-black hover:bg-amber-400 text-2xl tracking-normal font-[Delight] italic shadow-2xl"
            style={{
              border: "none",
              padding: "0.75rem 1.5rem",
              borderRadius: "30px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.3s ease",
            }}
          >
            <span className="font-[Canopee]">BOOK</span> Your Ride
          </button>
        </a>
      </div>
    </div>
  );
}
