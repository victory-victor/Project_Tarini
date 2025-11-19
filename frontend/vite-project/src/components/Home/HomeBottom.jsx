import React, { useEffect, useRef } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Background from '../../assets/images/Tarini-Background.png';
import HomeBottomCursor from '../../animations/HomeBottomCursor';
import SplitText from '../../animations/SplitText';
import Car from '../../assets/images/Tarini-CarWithoutWheels.png'

gsap.registerPlugin(ScrollTrigger);

const HomeButton = () => {
  const contRef = useRef(null);
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const label1Ref = useRef(null);
  const label2Ref = useRef(null);

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(carRef.current, {
        x: '185%',
        delay: 0.5,
        duration: 3,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: contRef.current,
          start: 'top top',
          end: '+=1000',
          scrub: 1,
          markers: false,
        },
      });

      gsap.from(label1Ref.current, {
        x: 600,
        y: -160,
        duration: 3,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: contRef.current,
          start: 'top top',
          end: '+=1000',
          scrub: 1,
        },
      });

      gsap.to(label2Ref.current, {
        x: 1000,
        y: 160,
        duration: 3,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: contRef.current,
          start: 'top top',
          end: '+=1000',
          scrub: 1,
        },
      });
      ScrollTrigger.create({
        trigger: contRef.current,
        start: 'top top',
        end: '+=1000',
        pin: true,
        scrub: 1,
        // markers: true,
      });

    });

    return () => ctx.revert();
  }, []);



  return (
    <>
      <div className="min-h-[200vh] w-full">
        <HomeBottomCursor />
        <section id='home-bottom'
          ref={contRef}
          className="relative w-full h-screen bg-cover bg-center"
          style={{
            backgroundImage: `url(${Background})`,
          }}
        >
          <div
            ref={label1Ref}
            className="label1 h-30 w-[130vw] absolute top-20 -left-50 bg-[#fbfb00] -rotate-15 flex text-[6vw] gap-x-10 justify-evenly items-center font-bold"
          >
            <h3 className="font-[Helvetica] tracking-tighter">Join</h3>
            <h3 className="font-[Delight]">Join</h3>
            <h3 className="font-[Canopee]">Join</h3>
            <h3 className="font-[font] tracking-tighter">Join</h3>
            <h3 className="font-[Helvetica] tracking-tighter">Join</h3>
            <h3 className="font-[Delight]">Join</h3>
            <h3 className="font-[Helvetica] tracking-tighter">Join</h3>
            <h3 className="font-[Delight]">Join</h3>
          </div>
          <div
            ref={label2Ref}
            className="label2 h-30 w-[130vw] absolute top-20 -left-50 bg-[#fbfb00] rotate-15 flex text-[6vw] gap-x-10 justify-evenly items-center font-bold"
          >
            <h3 className="font-[Helvetica] tracking-tighter">*NOW</h3>
            <h3 className="font-[Delight]">*NOW</h3>
            <h3 className="font-[Canopee]">*NOW</h3>
            <h3 className="font-[font] tracking-tighter">*NOW</h3>
            <h3 className="font-[Canopee]">*NOW</h3>
            <h3 className="font-[font] tracking-tighter">*NOW</h3>
            <h3 className="font-[Canopee]">*NOW</h3>
          </div>
          <div ref={carRef}>
            {/* <DotLottieReact
              className="h-[50vw] absolute -left-[95%] top-16"
              src="https://lottie.host/3160e6e7-08c6-4875-ba01-a64a93db7ee4/VMOY1aHwoc.lottie"
              autoplay
              loop
            /> */}
            <img className="h-[50vw] absolute -left-[80%] top-30" src={Car} alt="" />
          </div>
        </section>
        
      </div>
    </>
  );
};

export default HomeButton;
