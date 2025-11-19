import React, { useEffect } from 'react'
import Video from '../../assets/videos/2.mp4'
import gsap from 'gsap'
import HomeAboutUsCursor from '../../animations/HomeAboutUsCursor'
import Ribbons from '../../animations/Ribbons'

const HomeAboutUs = () => {
  useEffect(() => {
    gsap.fromTo('.tarini-about-video',
      { opacity: 0, scale: 0 },
      {
        opacity: 1, scale: 1, duration: 1.8, ease: 'power4.out', delay: 0.8, scrollTrigger: {
          trigger: "#home-about",
          start: "top 55%",
          // markers: true,
        },
      },)
    gsap.fromTo('.tarini-about-para span',
      { y: '100%', opacity: 0 },
      {
        y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.2, stagger: 0.1, scrollTrigger: {
          trigger: "#home-about",
          start: "top 60%",
          // markers: true,
        },
      },)
    gsap.fromTo('.tarini-about-text span',
      { y: '100%', opacity: 0 },
      {
        y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.1, scrollTrigger: {
          trigger: "#home-about",
          start: "top 70%",
          // markers: true,
        },
      },)
  }, [])

  return (
    <div id='home-about' className='h-[112vh] w-full mt-20 pt-15 relative'>
      <div className='absolute top-0 left-0 w-full mix-blend-darken z-[99]' style={{ height: '100%', overflow: 'hidden' }}>
        <Ribbons
          blobType="circle"
          fillColor="#ffe600"
          trailCount={3}
          sizes={[60, 125, 75]}
          innerSizes={[20, 35, 25]}
          innerColor="rgba(255,255,255,0.8)"
          opacities={[0.6, 0.6, 0.6]}
          shadowColor="rgba(0,0,0,0.75)"
          shadowBlur={5}
          shadowOffsetX={10}
          shadowOffsetY={10}
          filterStdDeviation={30}
          useFilter={true}
          fastDuration={0.1}
          slowDuration={0.5}
          zIndex={100}
        />
      </div>
      <div className="about-container flex">
        <div className="h-screen w-[45%] ">
          <video className='tarini-about-video h-full w-full object-cover' muted loop autoPlay src={Video}></video>
        </div>
        <div className="h-screen w-[55%] px-10">
          <h2 className="text-9xl text-center font-bold font-[Canopee] uppercase"><div className="tarini-about-text overflow-hidden h-[7.6vw]"><span className='inline-block italic'>About Us</span></div></h2>
          <h3 className="text-xl leading-[0.7] font-[monospace] tracking-[-1.8px] mt-15">
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>Our mission is to create a safer environment for women through technology.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>This web app is designed to provide real-time safety tools, trusted ride options,</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>and a supportive community — empowering women to move freely and</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>  confidently wherever they go.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>Your safety is our priority. Together, we can build a world where every woman</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>feels protected, heard, and secure.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>We understand the everyday challenges women face when traveling alone or at </span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>odd hours. Whether it's late-night rides, unfamiliar routes, or emergency</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>situations — our platform is built to give you back control and peace of mind.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>Through location tracking, emergency contacts, verified drivers, and instant</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>alerts, we aim to make every journey safe and stress-free. But beyond tools, we</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>are building trust — a community that stands together for change.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>Our team is driven by empathy, innovation, and a shared vision: a future where</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>women don't have to second-guess their safety. We believe safety is not a</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>privilege — it's a right. And with every line of code, every feature, and every</span></div>
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>update, we're getting closer to that reality.</span></div>
            <br /><br />
            <div className="tarini-about-para overflow-hidden inline-block h-[1.6vw]"><span className='inline-block'>Thank you for believing in us. Let's redefine safety, together.</span></div>
          </h3>
        </div>
      </div>
    </div>

  )
}

export default HomeAboutUs
