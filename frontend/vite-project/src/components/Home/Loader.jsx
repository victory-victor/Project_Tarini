import { useEffect } from "react";
import { gsap } from "gsap";
import Img1 from '../../assets/BlackBg/02.jpg'

const Loader = () => {
    useEffect(() => {
        const tl = gsap.timeline();
        tl.fromTo(
            '#loader h3',
            { opacity: 0, },
            {
                opacity: 1,
                duration: 0.6,
                stagger: 0.15,
                ease: 'power2.out',
                delay: 0.1
            }
        );
        tl.to('#loader h3', {
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.in',
            delay: 0.4,
        });
        tl.to('#loader', {
            y: '-100%',
            duration: 1,
            ease: 'power4.inOut',
        });

        tl.set('#loader', {
            display: 'none',
        });
    }, []);


    return (
        <>
            <div id="loader" className="h-screen w-full z-[150] bg-black fixed top-0 left-0">
                <div className="h-screen w-full flex absolute z-[110]">
                    <div className="h-full w-full">
                        <img src={Img1} alt="Image 1" className="w-full h-full object-cover" />
                    </div>
                </div>
                <div
                    className="w-full h-screen flex flex-col md:flex-row justify-center items-center gap-[0.5vw] uppercase font-[Canopee] relative z-[120]"
                >
                    <h3 className="text-[5vw] md:text-[2.5vw] tracking-wide font-semibold text-[#ffe600] relative ">
                        For Women.
                    </h3>
                    <h3 className="text-[5vw] md:text-[2.5vw] tracking-wide font-semibold text-[#ffe600] relative ">
                        By Women.
                    </h3>
                    <h3 className="text-[5vw] md:text-[2.5vw] tracking-wide font-semibold text-[#ffe600] relative ">
                        Driven with Grace. ®
                    </h3>
                </div>
            </div>
        </>
    );
};

export default Loader;
