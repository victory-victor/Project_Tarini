import React from 'react';
import Ropes from '../assets/videos/ropes.mp4';
import ScrollVelocity from '../animations/ScrollVelocity';

const Footer = () => {
  const velocity = 100;

  return (
    <footer id='foot' className="relative w-full min-h-[100vh] text-white  py-24 font-[Delight] overflow-hidden bg-black">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src={Ropes}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
      <div className="relative z-10 w-full mx-auto flex flex-col items-center text-center space-y-10">
        <ScrollVelocity
          texts={[
            <span className="flex items-center justify-center gap-10">
              <h1 className="">Tarini@Tarini.com</h1>
              <lord-icon
                src="https://cdn.lordicon.com/ipyszerf.json"
                trigger="hover"
                style={{ width: '120px', height: '120px', marginTop: '10px' }}
              ></lord-icon>
            </span>
          ]}
          velocity={velocity}
          className="custom-scroll-text text-9xl w-[80vw] font-[Delight] italic h-35 bg-[#fbff00] text-black mb-25"
        />

        <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-normal">
          Drive with <span className="text-[#FACC15]">Purpose</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
          Empowering women through safe, reliable transportation. Be a part of something bigger — one ride, one story, one change at a time.
        </p>

        <div className="flex gap-4 mt-6">
          <a href="/driver-login"><button className="px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition">
            Become a Driver
          </button></a>
          <button className="px-6 py-3 rounded-full border border-white font-medium hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
        <div className="flex justify-center items-center mt-40 gap-x-6">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-500"
        >
          <lord-icon
            src="https://cdn.lordicon.com/wgtaryar.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-pink-500"
        >
          <lord-icon
            src="https://cdn.lordicon.com/oemjpisw.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-400"
        >
          <lord-icon
            src="https://cdn.lordicon.com/ioihllwu.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-700"
        >
          <lord-icon
            src="https://cdn.lordicon.com/bjdrneur.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-700"
        >
          <lord-icon
            src="https://cdn.lordicon.com/dbvisxjw.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://reddit.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-700"
        >
          <lord-icon
            src="https://cdn.lordicon.com/olgwaaov.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-700"
        >
          <lord-icon
            src="https://cdn.lordicon.com/kpoplnek.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-3xl hover:text-blue-700"
        >
          <lord-icon
            src="https://cdn.lordicon.com/dbcganmh.json"
            trigger="hover"
            style={{ width: "50px", height: "50px" }}>
          </lord-icon>
        </a>
      </div>
        <div className="w-full">
          <div className="px-6">
            <div className="w-full h-[1px] bg-white/10 my-8"></div>
          </div>
          <div className="w-full flex flex-row justify-between items-center text-sm text-gray-500 space-y-4 md:space-y-0 px-6">
            <p>© {new Date().getFullYear()} Tarini</p>
            <p>All rights reserved</p>
          </div>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;
