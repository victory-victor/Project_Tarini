import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Video1 from '../assets/videos/Tarini-Driverlogin.mp4';
import Img1 from '../assets/WhiteBg/03.jpg'
import Loader1 from '../common/Loader1';
import axios from 'axios';
import gsap from 'gsap';

const DriverLogin = () => {
  const [error, setError] = useState('');
  const errorRef = useRef(null);
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/driver/login',
        form,
        { withCredentials: true }
      );
      navigate('/driver');
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);

      if (errorRef.current) {
        gsap.fromTo(
          errorRef.current,
          { y: -50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
        );
      }

      // setTimeout(() => {
      //   if (errorRef.current) {
      //     gsap.to(errorRef.current, {
      //       y: -50,
      //       opacity: 0,
      //       duration: 0.4,
      //       onComplete: () => setError(''),
      //     });
      //   } else {
      //     setError('');
      //   }
      // }, 3000);
    }
  };

  return (
    <div className="main h-screen w-full">
      <Loader1 />
      <div className="flex h-full w-full">
        <div className="left w-1/2">
          <video className='h-full w-full object-cover' src={Video1} autoPlay loop muted></video>
        </div>
        <div className="right w-1/2 flex flex-col justify-center items-center bg-white pt-30 font-[Delight] bg-cover bg-center relative" style={{ backgroundImage: `url(${Img1})` }}>
          {error && (
            <div ref={errorRef} className="absolute top-40 w-[70%] bg-red-600 text-white text-center py-3 shadow-lg rounded-lg text-xl font-[font] tracking-tight z-50">
              {error}
            </div>
          )}
          <div className="">
            <h1 className="text-5xl font-bold mb-2">
              Login to <span className="text-[#ffe600] uppercase font-[Helvetica] font-extrabold tracking-[-3px] text-shadow-sm">Tarini</span>
            </h1>
            <h2 className="text-2xl mb-8">Welcome Back to your <span className='font-[font] tracking-tight italic mr-1'>Driver</span><span className='font-[Canopee] tracking-tighter italic mr-1'>account</span> </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full max-w-md ">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />
              <button
                type="submit"
                className="w-98 h-10 flex justify-center items-center bg-[#ffe600] text-black cursor-pointer py-3 rounded-full font-semibold hover:bg-[#ffc107] transition duration-300 mt-4 font-[Poppins] italic tracking-tight shadow-lg"
              >
                Login
              </button>
            </form>
            <p className="mt-6 text-sm text-gray-600 text-center font-[Canopee]">
              Don't have an account?{' '}
              <Link to="/driver-signup" className="text-[#ffe600] hover:underline text-shadow-sm">
                signup
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DriverLogin;
