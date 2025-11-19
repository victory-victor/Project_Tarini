import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Video1 from '../assets/videos/Tarini-Driversignup.mp4';
import Img1 from '../assets/WhiteBg/03.jpg'
import HomeGetStarted from '../components/Home/HomeGetStarted';
import Loader1 from '../common/Loader1';
import gsap from 'gsap';

const DriverSignUp = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [liveSelfieBlob, setLiveSelfieBlob] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [error, setError] = useState('');
  const errorRef = useRef()
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    vehicleType: '',
    gender: '',
    licenseFile: null,
    passportPhotoFile: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleFaceVerification = async () => {
    if (!form.passportPhotoFile || !liveSelfieBlob) {
      alert("Please upload passport photo and capture a live selfie first.");
      return;
    }

    setIsVerifying(true);
    const formData = new FormData();
    formData.append("passportPhoto", form.passportPhotoFile);
    formData.append("liveSelfie", liveSelfieBlob, "selfie.jpg");

    try {
      const response = await axios.post('http://localhost:5000/api/verify-driver', formData, {
        withCredentials: true,
      });
      const data = response.data;

      if (data.verified) {
        alert("✅ Face verification passed!");
        setIsVerified(true);
      } else {
        alert("❌ Face verification failed. Please try again.");
        setIsVerified(false);
      }
    } catch (err) {
      console.error(err);
      alert("Face verification error. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('fullName', form.fullName);
      formData.append('email', form.email);
      formData.append('phone', form.phone);
      formData.append('password', form.password);
      formData.append('vehicleType', form.vehicleType);
      formData.append('gender', form.gender);
      formData.append('licenseFile', form.licenseFile);
      formData.append('passportPhotoFile', form.passportPhotoFile);

      const response = await axios.post('http://localhost:3000/api/auth/driver/register', formData, {
        withCredentials: true
      });

      console.log(response.data);
      navigate('/driver');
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
    }
  };

  return (
    <div className="main h-[180vh] w-full">
      <Loader1 />
      <div className="flex h-full w-full">
        <div className="left w-1/2">
          <video className='h-full w-full object-cover' src={Video1} autoPlay loop muted></video>
        </div>
        <div className="right w-1/2 flex flex-col justify-center items-center bg-white pt-30 font-[Delight] bg-cover bg-center relative"
          style={{ backgroundImage: `url(${Img1})` }}>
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
            <h2 className="text-2xl mb-8">Create your <span className='font-[font] tracking-tight italic mr-1'>Driver</span><span className='font-[Canopee] tracking-tighter italic mr-1'>account</span></h2>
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
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create Password"
                required
                className="w-96 h-10 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              />
              <select
                name="vehicleType"
                value={form.vehicleType}
                onChange={handleChange}
                required
                className="w-96 h-11 text-md p-3 rounded-md bg-zinc-50 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#ffe600] transition duration-300 shadow-lg"
              >
                <option value="" disabled>
                  Select Vehicle Type
                </option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="SUV">SUV</option>
                <option value="Auto Rickshaw">Auto Rickshaw</option>
                <option value="Bike">Bike</option>
              </select>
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
              <label className="text-gray-700 font-medium">
                Upload Your Driving License
                <input
                  type="file"
                  name="licenseFile"
                  accept="image/*,.pdf"
                  onChange={handleChange}
                  required
                  className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-black file:text-white hover:file:shadow-xl cursor-pointer"
                />
              </label>
              <label className="text-gray-700 font-medium">
                Upload Your Photo (It must be clear)
                <input
                  type="file"
                  name="passportPhotoFile"
                  accept="image/*,.pdf"
                  onChange={handleChange}
                  required
                  className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-black file:text-white hover:file:shadow-xl cursor-pointer"
                />
              </label>
              <div className="my-4">
                <p className="text-gray-700 font-medium mb-2">Capture Live Selfie</p>
                <video ref={videoRef} width="320" height="240" autoPlay muted className="rounded shadow-md" />
                <canvas ref={canvasRef} width="320" height="240" style={{ display: 'none' }} />
                <div className="mt-2 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
                        videoRef.current.srcObject = stream;
                      });
                    }}
                    className="bg-black text-white px-4 py-2 rounded shadow"
                  >
                    Start Camera
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const ctx = canvasRef.current.getContext("2d");
                      ctx.drawImage(videoRef.current, 0, 0, 320, 240);
                      canvasRef.current.toBlob(blob => {
                        setLiveSelfieBlob(blob);
                      }, 'image/jpeg');
                      setIsCapturing(true);
                      setTimeout(() => {
                        setIsCapturing(false);
                      }, 3000);
                    }}
                    disabled={isCapturing}
                    className={`px-4 py-2 rounded shadow transition duration-300 
                      ${isCapturing ? 'bg-gray-400 text-gray-800 cursor-not-allowed' : 'bg-[#ffe600] text-black hover:bg-yellow-400'}
                    `}
                  >
                    {isCapturing ? "Processing..." : "Capture Selfie"}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleFaceVerification}
                disabled={isVerifying}
                className="w-98 h-10 flex justify-center items-center bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-900 cursor-pointer transition duration-300 mt-4 font-[Poppins] italic tracking-tight shadow-lg"
              >
                {isVerifying ? "Verifying..." : "Verify Face & Gender"}
              </button>

              <button
                type="submit"
                disabled={!isVerified}
                className={`w-98 h-10 flex justify-center items-center ${isVerified ? 'bg-[#ffe600] hover:bg-[#ffc107]' : 'bg-gray-400 cursor-not-allowed'
                  } text-black py-3 rounded-full font-semibold transition duration-300 mt-4 font-[Poppins] italic tracking-tight shadow-lg`}
              >
                Create Account
              </button>

            </form>
            <p className="mt-6 text-sm text-gray-600 text-center font-[Canopee]">
              Already have an account?{' '}
              <Link to="/driver-login" className="text-[#ffe600] hover:underline text-shadow-sm">
                Log in
              </Link>
            </p>
          </div>
        </div>

      </div>
      {/* <div className="h-screen w-full">
        <HomeGetStarted />
      </div> */}
    </div>
  );
};

export default DriverSignUp;