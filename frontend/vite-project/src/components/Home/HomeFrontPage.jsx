import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import CarRight from '../../assets/images/Tarini-CarRight.png'
import Car2 from '../../assets/images/Tarini-CarLeft.png';
import Car5 from '../../assets/images/Tarini-Car3.png';
import Car6 from '../../assets/images/Tarini-Car4.png';
import Car7 from '../../assets/images/Tarini-Car5.png';
import Car8 from '../../assets/images/Tarini-Car6.png';
import gsap from 'gsap';

const HomeFrontPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSwiper, setShowSwiper] = useState(false);
  const headingRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSwiper(true);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    gsap.fromTo(headingRef.current,
      { y: '100%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 1.5, ease: 'power4.out', delay: 2.5 }
    );
    gsap.fromTo('.tarini-para span',
      { y: '100%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 1, ease: 'power4.out', delay: 3, stagger: 0.12 }
    );
  }, [])

  return (
    <div id='hero' className="h-[110vh] w-full flex relative bg-white ">
      <div style={{ display: showSwiper ? 'block' : 'none' }} className="w-[100vw] relative">
        <Swiper
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          modules={[Autoplay]}
          className="h-full w-full cursor-grab"
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          <SwiperSlide>
            <img 
              src={Car2}
              alt="Tarini Car 2"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 0 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
          <SwiperSlide>
            <img 
              src={Car8}
              alt="Tarini Car 3"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 1 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
          <SwiperSlide>
            <img 
              src={Car6}
              alt="Tarini Car 3"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 2 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
          <SwiperSlide>
            <img 
              src={Car7}
              alt="Tarini Car 3"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 3 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
          <SwiperSlide>
            <img 
              src={Car5}
              alt="Tarini Car 3"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 4 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
          <SwiperSlide>
            <img 
              src={CarRight}
              alt="Tarini Car 3"
              className={`absolute top-15 -left-10 h-[45vw] ${activeIndex === 5 ? 'fadeScaleRotate' : ''
                }`}
            />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="w-1/2 absolute top-30 right-0 text-right font-[Helvetica] pr-4 z-[89]">
        <div id='tarini-text' className="overflow-hidden inline-block h-[15vw] mt-6">
          <h1 ref={headingRef} className="text-[12.5vw] font-extrabold leading-tight tracking-[-20px] gradient-text-image select-none">
            TARINI
          </h1>
        </div>

        <h3 className="mt-6 w-70 text-lg text-gray-600 leading-[1.2] ml-auto tracking-tight">
          <div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'>Tarini is your trusted ride partner,</span></div> <div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'>built to ensure safety, comfort, and</span></div> <div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'>confidence
            for every woman on the</span></div><div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'> move. From secure drivers to real-</span></div><div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'>time tracking, we're
              redefining what</span></div><div className="tarini-para overflow-hidden inline-block h-[1.26vw]"><span className='inline-block'> safe travel means.</span></div>
        </h3>
        <div className="w-60 ml-auto mt-13 leading-[1.2]">
          <div className="tarini-para overflow-hidden inline-block h-[1.25vw]"><p className="text-base text-gray-800"><span className='inline-block'>Pick a plan, submit a ride request</span></p></div>
          <div className="tarini-para overflow-hidden inline-block h-[1.25vw]"><span className='inline-block'><a
            href="#"
            className="text-black text-lg font-medium border-b border-black hover:opacity-75 font-[Canopee]"
          >
            Explore Plans →
          </a></span></div>
        </div>
      </div>
    </div>
  );
};

export default HomeFrontPage;
