import React, { useEffect, useState } from 'react';
import logo from '../assets/images/Tarini-logo2.jpg';
import gsap from 'gsap';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isAuthRoute = ['/driver-login', '/driver-signup', '/passenger-signup', '/passenger-login'].includes(location.pathname);
    const isAuthRoute1 = ['/book-ride', '/driver'].includes(location.pathname);

    if (isAuthRoute) {
        return (
            <div className="navbar h-28 w-full fixed top-0 left-0 z-50 bg-white flex items-center justify-between px-10 shadow-md font-[Helvetica]">
                <a href="/">
                    <div className="h-35 w-35 rounded-full overflow-hidden shadow-lg">
                        <img
                            className="h-full w-full object-cover rounded-full hover:scale-[1.1] transition-all duration-300 cursor-pointer"
                            src={logo}
                            alt="Logo"
                        />
                    </div>
                </a>
            </div>
        );
    }
    if (isAuthRoute1) {
        return (
            <div className="navbar h-0">
            </div>
        );
    }

    const [activeLink, setActiveLink] = useState('Home');

    const navLinks = [
        { label: 'Home', href: '/' },
        { label: 'About', href: '#home-about' },
        { label: 'Blog', href: '#' },
        { label: 'Contact', href: '#foot' },
    ];

    useEffect(() => {
        gsap.to('.navbar', {
            y: -150,
            duration: 1.4,
            delay: 0.3,
            scrollTrigger: {
                trigger: '.navbar',
                start: 'top -10%',
                end: 'top -20%',
                scrub: 1,
                // markers: true,
            },
        });
        gsap.fromTo('.navbar nav div', 
            {y: '-100%', opacity: 0},
            {
            y: 0,
            duration: 0.8,
            delay: 3.3,
            opacity: 1,
            stagger: 0.2,
            ease: 'power4.out'
        });
    }, []);

    return (
        <div className="navbar h-28 w-full fixed top-0 left-0 z-50 shadow-lg font-[Helvetica] bg-white">
            <nav className="h-full w-full flex items-center justify-between px-10">
                <div className="h-35 w-35 rounded-full overflow-hidden shadow-lg">
                    <img
                        className="h-full w-full object-cover rounded-full hover:scale-[1.1] transition-all duration-300 cursor-pointer"
                        src={logo}
                        alt="Logo"
                    />
                </div>
                <div className="flex gap-8 tracking-tight text-md bg-[#ffe600] px-25 py-3 rounded-full shadow-lg font-medium">
                    {navLinks.map(({ label, href }) => (
                        <h3
                            key={label}
                            onClick={(e) => {
                                e.preventDefault();
                                setActiveLink(label);

                                if (href.startsWith('#')) {
                                    const target = document.querySelector(href);
                                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                                } else {
                                    navigate(href);
                                }
                            }}
                            className={`px-4 py-1 rounded-full cursor-pointer transition-colors duration-300 ${activeLink === label
                                    ? 'bg-white text-black shadow-sm'
                                    : 'text-black hover:bg-gray-50 transition-all duration-150'
                                }`}
                        >
                            {label}
                        </h3>
                    ))}
                </div>
                <div className="flex items-center justify-center hover:scale-[1.05] transition-all duration-300">
                    <a  className='inline-block' href="#home-hero" onClick={(e) => {
                        e.preventDefault();
                        const target = document.querySelector('#home-hero');
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }}>
                        <button className="bg-white px-6 py-2 rounded-full shadow-lg text-lg hover:bg-gray-50 transition-all duration-300 cursor-pointer tracking-tight flex items-center gap-2">
                            Get Started
                            <lord-icon
                                src="https://cdn.lordicon.com/ilgzgiqi.json"
                                trigger="hover"
                                style={{ width: '35px', height: '35px' }}
                            ></lord-icon>
                        </button>
                    </a>

                </div>
            </nav>
        </div>
    );
};

export default Navbar;
