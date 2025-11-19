import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Video1 from '../assets/videos/Tarini-Passengersignup.mp4';
import Img1 from '../assets/WhiteBg/10.jpg'
import HomeGetStarted from '../components/Home/HomeGetStarted';
import Loader1 from '../common/Loader1';
import axios from 'axios';
import gsap from 'gsap';

const PassengerSignup = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('');
  const errorRef = useRef()
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/passenger/register',
        form,
        { withCredentials: true }
      );
      console.log(response.data);
      navigate('/book-ride');
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed';
      setError(message);

      if (errorRef.current) {
        gsap.fromTo(
          errorRef.current,
          { y: -50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
        );
      }

      // // Auto-hide after 3s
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
        <div className="left w-1/2 flex flex-col justify-center items-center bg-white pt-30 font-[Delight] bg-cover bg-center relative" style={{ backgroundImage: `url(${Img1})` }}>
          {error && (
            <div
              ref={errorRef}
              className="absolute top-20 w-[70%] bg-red-600 text-white text-center py-3 shadow-lg rounded-md text-lg font-semibold z-50"
              style={{ opacity: 0, transform: 'translateY(-50px)' }}
            >
              {error}
            </div>
          )}
          <div className="">
            <h1 className="text-5xl font-bold mb-2">
              Welcome to <span className="text-[#ffe600] uppercase font-[Helvetica] font-extrabold tracking-[-3px] text-shadow-sm ">Tarini</span>
            </h1>
            <h2 className="text-2xl mb-8">Create your <span className='font-[Canopee] tracking-tighter italic mr-1'>account</span> </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full max-w-md ">
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />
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
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
                className="w-96 h-11 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              >
                <option value="" disabled>Select Gender</option>
                <option value="Female">Female</option>
              </select>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create Password"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />

              <button
                type="submit"
                className="w-98 h-10 flex justify-center items-center bg-[#ffe600] text-black py-3 rounded-full font-semibold hover:bg-[#ffc107] transition duration-300 mt-4 font-[Poppins] italic tracking-tight shadow-lg cursor-pointer"
              >
                Create Account
              </button>
            </form>
            <p className="mt-6 text-sm text-gray-600 text-center font-[Canopee]">
              Already have an account?{' '}
              <Link to="/passenger-login" className="text-[#ffe600] hover:underline text-shadow-sm">
                Log in
              </Link>
            </p>
          </div>
        </div>
        <div className="right w-1/2">
          <video className='h-full w-full object-cover' src={Video1} autoPlay loop muted></video>
        </div>
      </div>
      <div className="h-screen w-full">
        <HomeGetStarted />
      </div>
    </div>
  );
};

export default PassengerSignup;
