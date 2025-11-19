import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
const socket = io("http://localhost:3000", { withCredentials: true });
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaCheck, FaTimes, FaSignOutAlt } from "react-icons/fa";
import SplitText from "../../animations/SplitText";
import axios from "axios";

gsap.registerPlugin(ScrollTrigger);

export default function DriverDashboardHero() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const profileRef = useRef(null);

  const [driver, setDriver] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showRideModal, setShowRideModal] = useState(false);
  const [currentRide, setCurrentRide] = useState(null);
  const modalRef = useRef(null);

  // Fetch Driver
  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/auth/driver-details", {
          withCredentials: true,
        });
        setDriver(response.data.driver);
      } catch (error) {
        console.error("Failed to fetch driver details:", error);
      }
    };
    fetchDriver();
  }, []);

  // Socket Events
  useEffect(() => {
    if (driver) {
      const driverData = {
        name: driver.fullName || "Driver",
        lat: 19.076,
        lon: 72.8777,
        id: driver._id,
      };
      socket.emit("driverOnline", driverData);
    }

    socket.on("rideRequest", (data) => {
      console.log("New ride request:", data);
      setCurrentRide(data);
      setShowRideModal(true);
    });

    return () => {
      socket.off("rideRequest");
      socket.disconnect();
    };
  }, [driver]);

  // GSAP Animations
  useEffect(() => {
    const animationTimeout = setTimeout(() => {
      gsap.fromTo(
        heroRef.current?.querySelectorAll(".line") || [],
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        statsRef.current?.querySelectorAll(".stat-card") || [],
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.3,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        profileRef.current,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          delay: 0.5,
          ease: "power2.out",
        }
      );
    }, 4200);

    return () => clearTimeout(animationTimeout);
  }, []);

  const goOnlineOffline = () => {
    const toggle = document.getElementById("butn1");
    if (toggle.innerText === "Go Online") {
      toggle.innerText = "Go Offline";
      toggle.classList.remove("from-yellow-400", "to-orange-500");
      toggle.classList.add("from-red-400", "to-pink-500");
    } else {
      toggle.innerText = "Go Online";
      toggle.classList.remove("from-red-400", "to-pink-500");
      toggle.classList.add("from-yellow-400", "to-orange-500");
    }
  };

  const logout = async () => {
    try {
      await axios.get("http://localhost:3000/api/auth/driver/logout", { withCredentials: true });
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const stats = [
    { label: "Total Earnings", value: "$1,245", color: "text-green-400" },
    { label: "This Week", value: "$320", color: "text-blue-400" },
    { label: "Total Rides", value: "120", color: "text-yellow-300" },
    { label: "Hours Online", value: "56h", color: "text-purple-400" },
  ];

  const handleAcceptRide = () => {
    if (currentRide) {
      socket.emit("acceptRide", {
        passengerSocketId: currentRide.passenger.socketId,
        driverInfo: driver,
      });
      setShowRideModal(false);
      setCurrentRide(null);
    }
  };

  const handleDeclineRide = () => {
    if (currentRide) {
      socket.emit("declineRide", {
        passengerSocketId: currentRide.passenger.socketId,
      });
      setShowRideModal(false);
      setCurrentRide(null);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
      className="min-h-screen text-white px-6 py-16 flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Logout Button */}
      <button
        onClick={logout}
        title="Logout"
        className="absolute top-6 right-6 p-3 bg-red-600 hover:bg-red-700 rounded-full shadow-lg transition cursor-pointer"
      >
        <FaSignOutAlt size={32} />
      </button>

      {/* Profile Button */}
      <button
        onClick={() => setShowProfileModal(true)}
        title="View Profile"
        className="absolute top-6 left-6 p-3 bg-white/20 hover:bg-white/30 rounded-full shadow-lg transition cursor-pointer"
      >
        <lord-icon
          src="https://cdn.lordicon.com/hroklero.json"
          trigger="hover"
          style={{ width: "35px", height: "30px" }}
        ></lord-icon>
      </button>

      {/* Hero Section */}
      <div ref={heroRef} className="text-center mb-14">
        <h1 className="line font-bold drop-shadow-lg font-[Delight] italic">
          <div className="h-30 w-[100vw]">
            <SplitText
              text={`Welcome, ${driver?.fullName?.split(" ")[0] || "Driver"}`}
              className="text-white text-9xl font-[Delight] tracking-normal italic w-full"
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
          </div>
        </h1>
        <p className="line text-lg mt-4 opacity-80 font-[font] italic">
          Manage your rides, track earnings, and boost your performance.
        </p>
      </div>

      {/* Profile + Stats */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-start md:items-stretch gap-10 relative">
        <div
          ref={profileRef}
          className="bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 w-full md:w-1/3 text-center flex flex-col items-center font-[Delight] tracking-wide"
        >
          <img
            src={
              driver?.image ||
              "https://images.pexels.com/photos/157606/girl-black-dress-portrait-hair-157606.jpeg"
            }
            alt="Driver"
            className="w-28 h-28 object-cover rounded-full"
          />
          <h2 className="text-2xl font-semibold mt-4">
            {driver?.email || "Loading..."}
          </h2>
          <p className="opacity-70">⭐ 4.9 • 120 Rides</p>
          <button
            id="butn1"
            onClick={goOnlineOffline}
            className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold shadow-md hover:scale-105 transition font-[Canopee] italic"
          >
            Go Online
          </button>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full font-[font] tracking-tight"
        >
          {stats.map(({ label, value, color }, index) => (
            <div
              key={index}
              className="stat-card backdrop-blur-md rounded-xl p-6 shadow-lg hover:scale-[1.05] transition"
            >
              <h3 className="text-lg font-semibold opacity-80">{label}</h3>
              <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🚗 Ride Request Modal */}
      {showRideModal && currentRide && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 font-[font] tracking-tight">
          <div
            ref={modalRef}
            className="relative bg-white/10 text-white border border-white/20 rounded-3xl px-8 py-6 w-full max-w-lg shadow-[0_0_40px_rgba(255,255,255,0.15)] backdrop-blur-2xl"
          >
            <h2 className="text-3xl font-bold text-center mb-4">New Ride Request</h2>
            <p className="text-center text-lg mb-4">
              Pickup:{" "}
              <span className="text-yellow-300">
                {currentRide.pickup?.lat}, {currentRide.pickup?.lon}
              </span>
              <br />
              Drop:{" "}
              <span className="text-green-300">
                {currentRide.drop?.lat}, {currentRide.drop?.lon}
              </span>
              <br />
              Fare: <span className="text-blue-300">${currentRide.fare}</span>
            </p>
            <div className="flex justify-center gap-6 mt-6">
              <button
                onClick={handleAcceptRide}
                className="px-6 py-2 rounded-xl bg-green-500 text-black font-bold hover:bg-green-600 transition flex items-center gap-2"
              >
                <FaCheck /> Accept
              </button>
              <button
                onClick={handleDeclineRide}
                className="px-6 py-2 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition flex items-center gap-2"
              >
                <FaTimes /> Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 👤 Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 font-[font] tracking-tight">
          <div
            ref={modalRef}
            className="relative bg-white/10 text-white border border-white/20 rounded-3xl px-8 py-5 w-full max-w-lg shadow-[0_0_40px_rgba(255,255,255,0.15)] backdrop-blur-2xl overflow-hidden"
          >
            <button
              onClick={() => {
                gsap.to(modalRef.current, {
                  scale: 0.7,
                  opacity: 0,
                  y: 100,
                  duration: 0.5,
                  ease: "power3.inOut",
                  onComplete: () => setShowProfileModal(false),
                });
              }}
              className="absolute top-4 right-5 text-2xl font-bold text-gray-300 hover:text-white transition"
            >
              ×
            </button>
            <h2 className="text-4xl font-extrabold mb-6 text-center tracking-tight">
              Your <span className="font-[Canopee] text-amber-300">Profile</span>
            </h2>
            <div className="flex justify-center mb-6">
              <div className="relative">
                <img
                  src={
                    driver?.image ||
                    "https://images.pexels.com/photos/157606/girl-black-dress-portrait-hair-157606.jpeg"
                  }
                  alt="Driver"
                  className="w-28 h-28 object-cover rounded-full border-4 border-white/30 shadow-lg"
                />
              </div>
            </div>
            <div className="space-y-3 text-sm bg-white/5 p-5 rounded-2xl border border-white/10 shadow-inner font-[Helvetica]">
              <p><strong>Name:</strong> {driver?.fullName || "Loading..."}</p>
              <p><strong>Email:</strong> {driver?.email}</p>
              <p><strong>Phone:</strong> {driver?.phone}</p>
              <p><strong>Vehicle:</strong> {driver?.vehicleType}</p>
              <p><strong>Gender:</strong> {driver?.gender || "N/A"}</p>
            </div>
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2 tracking-normal">
                Driving <span className="font-[Canopee] text-amber-300">License</span>
              </h3>
              {driver?.license ? (
                <img
                  src={driver.license}
                  alt="License"
                  className="w-full h-58 object-cover rounded-2xl border border-white/20 shadow-md hover:scale-[1.02] transition-transform"
                />
              ) : (
                <p className="text-gray-300 text-sm italic">No license uploaded.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
