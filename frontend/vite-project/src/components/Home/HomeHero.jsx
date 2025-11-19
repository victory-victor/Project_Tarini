import React, { useEffect } from 'react'
import CarLeft from '../../assets/images/Tarini-CarLeft.png'
import Girl1 from '../../assets/images/Tarini-Girl1.png'
import Girl2 from '../../assets/images/Tarini-Girl2.png'
import gsap from 'gsap'
import { useNavigate } from 'react-router-dom'

const 
HomeHero = () => {
  useEffect(() => {
    gsap.to('.btn', {
      y: -15,
      duration: 0.5,
      delay: 0.1,
      repeat: -1,
      yoyo: true,
      ease: 'bounce.out'
    })
    gsap.fromTo('.tarini-hero-text .span1',
      { y: '100%', opacity: 0 },
      {
        y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.2, stagger: 0.12, scrollTrigger: {
          trigger: "#home-hero",
          start: "top 60%",
          // markers: true,
        },
      },
    );
    gsap.fromTo('.tarini-hero-para span',
      { y: '100%', opacity: 0 },
      {
        y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.5, stagger: 0.1, scrollTrigger: {
          trigger: "#home-hero",
          start: "top 55%",
          // markers: true,
        },
      },
    );
    gsap.fromTo('.tarini-home-imgdiv img',
      { y: '100%', scale: 0, opacity: 0 },
      {
        y: '0%', opacity: 1, scale: 1, duration: 0.8, ease: 'power4.out', delay: 0.1, stagger: 0.2, scrollTrigger: {
          trigger: "#home-hero",
          start: "top 45%",
          // markers: true,
        },
      },
    );
  }, [])

  useEffect(() => {
    const path = document.querySelector("#animated-line");
    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1,
      ease: 'power4.out',
      delay: 0.3,
      scrollTrigger: {
        trigger: "#home-hero",
        start: "top 115%",
        toggleActions: "play none none none",
        // markers: true,
      },
    });
  }, []);

  useEffect(() => {
    const string = document.querySelector("#string");
    const path = document.querySelector("#string svg path");

    const initialPath = "M 10 100 Q 500 100 990 100";
    const finalPath = "M 10 100 Q 500 100 990 100";

    const handleMouseMove = (e) => {
      const boundingRect = string.getBoundingClientRect();
      const x = e.clientX - boundingRect.left;
      const y = e.clientY - boundingRect.top;

      const constrainedX = Math.max(200, Math.min(x, 800));
      const constrainedY = Math.max(50, Math.min(y, 150));

      const dynamicPath = `M 10 100 Q ${constrainedX} ${constrainedY} 990 100`;

      gsap.to(path, {
        attr: { d: dynamicPath },
        duration: 0.3,
        ease: "power3.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(path, {
        attr: { d: finalPath },
        duration: 1.5,
        ease: "elastic.out(1, 0.2)",
      });
    };

    string.addEventListener("mousemove", handleMouseMove);
    string.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      string.removeEventListener("mousemove", handleMouseMove);
      string.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div id="string" className="relative w-full h-[200px] z-50">
        <div className="absolute left-4 top-[60px] text-xl tracking-wide font-bold font-[Canopee] z-10">
          Safe
        </div>
        <div className="absolute right-4 top-[60px] text-xl tracking-wide font-bold font-[Canopee] z-10">
          Journey
        </div>
        <svg
          className="w-full h-full absolute top-0 left-0"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            id="animated-line"
            d="M 10 100 Q 500 100 990 100"
            stroke="black"
            fill="transparent"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <div id='home-hero' className='h-screen w-full relative overflow-hidden font-[Helvetica] mb-30'>
        <div className="absolute top-[30%] left-10 z-20 max-w-2xl">
          <h1 className="text-6xl font-bold leading-[0.8] text-gray-900 mb-6 tracking-tighter">
            <div className="tarini-hero-text overflow-hidden inline-block h-[3.6vw]"><span className='span1 inline-block'>Ride with <span className='span2 font-[Canopee] tracking-normal'>Confidence.</span></span></div><div className="tarini-hero-text overflow-hidden inline-block h-[3.6vw] "><span className='span1 inline-block'><span className='font-[Delight] tracking-normal'>Driven</span> by Women.</span></div>
          </h1>
          <h3 className="text-lg text-gray-700 mb-8 tracking-tight max-w-xl leading-[1.2]">
            <div className="tarini-hero-para overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'>Experience safe, reliable, and empowering transportation — where every</span></div><div className="tarini-hero-para overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'>ride supports women behind the wheel. Join us in redefining urban mobility,</span></div><div className="tarini-hero-para overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'> one ride at a time.</span></div>
          </h3>
          <a href="/passenger-signup"><button className="btn bg-black text-white px-6 py-3 rounded-full text-lg hover:bg-gray-900 transition duration-150 tracking-wide cursor-pointer font-[Delight]">
            <span className='font-[Canopee] tracking-normal'>BOOK</span> Your Ride
          </button></a>
        </div>
        <div className="tarini-home-imgdiv relative h-full w-full">
          <img loading='lazy' className='absolute bottom-0 right-[-5%] h-170 z-10' src={CarLeft} alt="Car Left" />
          <img loading='lazy' className='absolute bottom-0 right-[0%] h-170 z-20' src={Girl1} alt="Female Driver 1" />
          <img loading='lazy' className='absolute top-20 right-[34%] h-120 z-0' src={Girl2} alt="Female Driver 2" />
        </div>
      </div>
    </>
  )
}

export default HomeHero
