import React, { useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import gsap from 'gsap';

const Loader2 = () => {
    useEffect(() => {
        const tl = gsap.timeline({
            delay: 4,
        });

        tl.to('#loader2', {
            y: '-100%',
            duration: 1.2,
            ease: 'power4.inOut',
        }).set('#loader2', {
            display: 'none',
        });
    }, []);

    return (
        <div
            id="loader2"
            className="fixed top-0 left-0 z-50 bg-white h-screen w-full flex justify-center items-center"
        >
            <DotLottieReact style={{height:'30vw', width:'50vw'}}
                src="https://lottie.host/839b8206-ed46-4048-8667-0ece329ebd36/79d27mIdj2.lottie"
                loop
                autoplay
            />
        </div>
    );
};

export default Loader2;
