import React, { useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import gsap from 'gsap';

const Loader1 = () => {
  useEffect(() => {
    const tl = gsap.timeline({
      delay: 4,
    });

    tl.to('#loader1', {
      y: '-100%',
      duration: 1.2,
      ease: 'power4.inOut',
    }).set('#loader1', {
      display: 'none',
    });
  }, []);

  return (
    <div
      id="loader1"
      className="fixed top-0 left-0 z-50 bg-white h-screen w-full flex justify-center items-center"
    >
      <DotLottieReact
        src="https://lottie.host/2f10f398-55a6-4e77-b3b1-49f735f6d2be/NP16qWZRZJ.lottie"
        loop
        autoplay
      />
    </div>
  );
};

export default Loader1;
