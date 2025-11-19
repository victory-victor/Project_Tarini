import gsap from 'gsap';
import React, { useEffect } from 'react';
import ImageTrail from '../../animations/ImageTrail';

const HomeHero1 = () => {
  useEffect(() => {
    gsap.to('.btn1', {
      y: -45,
      repeat: -1,
      yoyo: true,
      ease: 'bounce.out'
    });
    gsap.fromTo(
      '.driver-hero-text',
      { y: '-100%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.5,
        ease: 'back.out(2)',
        delay: 0.2,
        stagger: 0.05,
        scrollTrigger: {
          trigger: "#home-hero1",
          start: "top 55%",
          // markers: true,
        },
      }
    );
    gsap.fromTo('.tarini-hero1-text span',
      { y: '100%', opacity: 0 },
      {
        y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.4, stagger: 0.12, scrollTrigger: {
          trigger: "#home-hero1",
          start: "top 50%",
          // markers: true,
        },
      },
    );
  }, []);

  useEffect(() => {
    const path = document.querySelector("#animated-line1");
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
        trigger: "#home-hero1",
        start: "top 105%",
        toggleActions: "play none none none",
        // markers: true,
      },
    });
  }, []);

  useEffect(() => {
    const string = document.querySelector("#string1");
    const path = document.querySelector("#string1 svg path");


    const initialPath = "M 10 100 Q 500 100 990 100";
    const finalPath = initialPath;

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
  }, []);  // run once after mount

  return (
    <>
      <div id="string1" className="relative w-full h-[200px] z-50">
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
            id='animated-line1'
            d="M 10 100 Q 500 100 990 100"
            stroke="black"
            fill="transparent"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <div id='home-hero1' className='h-[95vh] w-full -mt-40 relative'>
        <div className='absolute top-40 bottom-0 left-0 z-[99] w-full h-[60%] overflow-hidden mix-blend-darken'>
          <ImageTrail
            items={[
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhYmQyDgsW-t4XmeMUWjCAu6pYz9ccWGxGkA&s?auto=compress&cs=tinysrgb&w=640',
              'https://thumbs.dreamstime.com/b/cartoon-yellow-cool-taxi-car-vector-icon-green-background-130875797.jpg?auto=compress&cs=tinysrgb&w=640',
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP8Ty86IHCRCArG8XIBX8g2KNumPCnyyEf9w&s?auto=compress&cs=tinysrgb&w=640',
              'https://hips.hearstapps.com/hmg-prod/images/02-us-chiron-1513866058.jpg?crop=1.00xw:0.752xh;0,0.221xh&resize=640:*?auto=compress&cs=tinysrgb&w=640',
              'https://t3.ftcdn.net/jpg/09/71/94/58/360_F_971945805_qqLSCI0XkT2UpvDSfZPxZJsRllXj6BSo.jpg?auto=compress&cs=tinysrgb&w=640',
              'https://i.ytimg.com/vi/JlIWcYhA9Es/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCKWxDkE5Lp-iB9Fb6DK_5E8ulU6g?auto=compress&cs=tinysrgb&w=640',
            ]}
            variant={1}
          />
        </div>
        <div className="flex flex-col items-center justify-start h-full px-4 text-center mt-40 absolute top-0 left-0 z-40">
          <h1 className="text-[10vw] mb-4 text-[#222] font-[Delight] italic uppercase tracking-[-2px] font-bold w-[100vw]"><div className=" overflow-hidden h-[15vw]">
            <span className="driver-hero-text inline-block">W</span>
            <span className="driver-hero-text inline-block">e</span>
            <span className="driver-hero-text inline-block">l</span>
            <span className="driver-hero-text inline-block">c</span>
            <span className="driver-hero-text inline-block">o</span>
            <span className="driver-hero-text inline-block">m</span>
            <span className="driver-hero-text inline-block">e</span>
            <span className="driver-hero-text inline-block">,</span>
            <span className="driver-hero-text inline-block">&nbsp;</span>
            <span className="driver-hero-text inline-block">D</span>
            <span className="driver-hero-text inline-block">r</span>
            <span className="driver-hero-text inline-block">i</span>
            <span className="driver-hero-text inline-block">v</span>
            <span className="driver-hero-text inline-block">e</span>
            <span className="driver-hero-text inline-block">r</span></div>
          </h1>
          <h3 className="text-xl font-[font] text-gray-700 max-w-2xl mb-6 leading-[1] tracking-tight mt-5">
            <div className="tarini-hero1-text overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'>You're not just driving — you're empowering women to move safely and</span></div><div className="tarini-hero1-text overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'>confidently.
              Thank you for being a part of this mission. Let's make every</span></div><div className="tarini-hero1-text overflow-hidden inline-block h-[1.3vw]"><span className='inline-block'> journey a secure one.</span></div>
          </h3>
          <a href="/driver-signup"><button className="btn1 bg-black text-white px-10 py-5 rounded-full text-3xl hover:bg-gray-800 transition duration-300 font-[Helvetica] capitalize tracking-tight mt-25 cursor-pointer font-bold">
            Start Your Journey
          </button></a>
        </div>
      </div>
    </>
  );
}

export default HomeHero1;
