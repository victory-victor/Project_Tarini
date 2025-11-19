import React, { useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import gsap from 'gsap';

const Loader3 = () => {
    useEffect(() => {
        const tl = gsap.timeline({
            delay: 5,
        });

        tl.to('#loader3', {
            y: '-100%',
            duration: 1.2,
            ease: 'power4.inOut',
        }).set('#loader3', {
            display: 'none',
        });
    }, []);

    return (
        <div
            id="loader3"
            className="fixed top-0 left-0 z-50 bg-white h-screen w-full flex justify-center items-center"
        >
            <DotLottieReact style={{height: '40vw', width: '80vw'}}
                src="https://lottie.host/3d464085-458c-4996-a5b4-a5060e99aa14/6fuIlfrbr5.lottie"
                loop
                autoplay
            />
        </div>
    );
};

export default Loader3;
