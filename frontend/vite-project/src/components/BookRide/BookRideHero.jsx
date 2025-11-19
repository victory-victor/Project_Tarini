import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltedCard from "../../animations/TiltedCard";
import Girls1 from '../../assets/images/Girls1.png'
import axios from 'axios'
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// If you want a custom driver icon you can import or define it
import L from "leaflet";
const driverIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/151/151881.png", // example car icon
  iconSize: [30, 30],
});

const API_KEY = "pk.173526ee01635583970283f4119b8d2d";

function decodePolyline(encoded) {
  let index = 0, lat = 0, lng = 0;
  const coordinates = [];

  while (index < encoded.length) {
    let result = 0, shift = 0, b;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = ((result & 1) ? ~(result >> 1) : (result >> 1));
    lat += dlat;

    result = 0; shift = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = ((result & 1) ? ~(result >> 1) : (result >> 1));
    lng += dlng;

    coordinates.push([lat / 1e5, lng / 1e5]);
  }

  return coordinates;
}

gsap.registerPlugin(ScrollTrigger);

export default function BookRideHero() {
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const messageRef = useRef(null);
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [rideType, setRideType] = useState('');
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const overlayRef = useRef(null);
  const [showCars, setShowCars] = useState(false);
  const [mapData, setMapData] = useState(null);
  const [fareAmount, setFareAmount] = useState(null);
  const [driverDetails, setDriverDetails] = useState(null);
  const [sosActive, setSosActive] = useState(false);


  const getCoordinates = async (place) => {
    const res = await axios.get(
      `https://us1.locationiq.com/v1/search.php`,
      { params: { key: API_KEY, q: place, format: "json" } }
    );
    if (res.data && res.data.length > 0) {
      return { lat: parseFloat(res.data[0].lat), lon: parseFloat(res.data[0].lon) };
    }
    throw new Error("Location not found!");
  };

  const getRoute = async (from, to) => {
    const url = `https://us1.locationiq.com/v1/directions/driving/${from.lon},${from.lat};${to.lon},${to.lat}/route`;
    const res = await axios.get(url, {
      params: { key: API_KEY, overview: "full", geometries: "polyline" }
    });
    if (res.data.routes && res.data.routes.length > 0) {
      const route = res.data.routes[0];
      const distanceKm = route.distance / 1000;
      const durationMin = (route.duration / 60) * 2.5; // traffic factor
      const routePoints = decodePolyline(route.geometry);
      return { routePoints, distanceKm, durationMin };
    }
    throw new Error("Route not found!");
  };

  const calculateFare = (distanceKm, durationMin) => {
    const vehicleRates = {
      Economy: { base: 10, perKm: 12, perMin: 1 },
      Sedan: { base: 19, perKm: 14, perMin: 1 },
      Premium: { base: 21, perKm: 16, perMin: 1.5 },
      SUV: { base: 25, perKm: 18, perMin: 2 },
    };

    const rates = vehicleRates[rideType];
    if (!rates) {
      throw new Error("Invalid vehicle type");
    }
    let fare = rates.base + (rates.perKm * distanceKm) + (rates.perMin * durationMin);
    const hour = new Date().getHours();
    if ((hour >= 8 && hour <= 10) || (hour >= 18 && hour <= 20)) {
      fare *= 1.5; // surge
    }
    return fare.toFixed(2);
  };

  const logout = async () => {
    try {
      await axios.get("http://localhost:3000/api/auth/passenger/logout", { withCredentials: true });
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  useEffect(() => {
    if (message && messageRef.current) {
      gsap.set(messageRef.current, { opacity: 1 });
      const timer = setTimeout(() => {
        gsap.to(messageRef.current, {
          opacity: 0,
          duration: 1,
          y: -50,
          onComplete: () => {
            setMessage('');
            setMessageType('');
          },
        });
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    const animationTimeout = setTimeout(() => {
      gsap.fromTo(
        '.driver-hero-text1',
        { y: '-100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.5,
          ease: 'bounce.out(2)',
          delay: 0.2,
          stagger: 0.1,
        }
      );
      gsap.fromTo('.tarini-hero1-text1 span',
        { y: '100%', opacity: 0 },
        {
          y: '0%', opacity: 1, duration: 0.8, ease: 'power4.out', delay: 0.4, stagger: 0.12
        },
      );

      // Card wow effect
      gsap.fromTo(
        cardRef.current,
        { scale: 0.8, opacity: 0, y: 100 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.8,
          ease: "elastic.out(1, 0.5)",
        }
      );
    }, 5050)
    return () => {
      clearTimeout(animationTimeout);
    };
  }, []);

  // Animate overlay in when showCars becomes true
  useEffect(() => {
    if (showCars && overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    }
  }, [showCars]);

  const handleClose = () => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => setShowCars(false),
      });
    }
  };

  const chooseRideTypeEconomy = () => setRideType("Economy");
  const chooseRideTypeSedan = () => setRideType("Sedan");
  const chooseRideTypePremium = () => setRideType("Premium");
  const chooseRideTypeSUV = () => setRideType("SUV");

  const handleSubmit = async () => {
    if (!pickup || !drop || !rideType) {
      setMessage("Please fill all fields and select a ride type");
      setMessageType("error");
      return;
    }

    try {
      const pick = await getCoordinates(pickup);
      const dropp = await getCoordinates(drop);

      // simulate drivers
      const drivers = [
        { name: "Meena", lat: pick.lat + 0.01, lon: pick.lon + 0.01 },
        { name: "Rekha", lat: pick.lat - 0.01, lon: pick.lon - 0.01 }
      ];
      // pick first for demo
      const driver = drivers[0];
      const driverCoords = { lat: driver.lat, lon: driver.lon };

      const { routePoints, distanceKm, durationMin } = await getRoute(pick, dropp);
      const fare = calculateFare(distanceKm, durationMin);

      const response = await axios.post(
        "http://localhost:3000/api/passenger/book-ride",
        {
          pickup,
          drop,
          passengers,
          paymentMethod,
          rideType,
        },
        { withCredentials: true }
      );

      setMapData({ pickupCoords: pick, dropCoords: dropp, driverCoords, routePoints });
      setFareAmount(fare);
      setDriverDetails(driver);
      setMessage(`Ride booked successfully!`);
      setMessageType("success");

      // reset form
      setPickup('');
      setDrop('');
      setPassengers('1');
      setPaymentMethod('card');
      setRideType('');
    } catch (error) {
      console.error("Booking failed", error);
      setMessage("Failed to book ride.");
      setMessageType("error");
    }
  };


  return (
    <div
      className="font-[Delight] h-full"
      style={{
        // minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `url(${Girls1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',

      }}
    >
      <button
        onClick={logout}
        title="Logout"
        className="absolute top-6 left-6 p-3 bg-[#ffe600] hover:bg-[#eed70b] hover:scale-[1.05] rounded-full shadow-lg transition cursor-pointer text-black z-20 flex justify-center items-center px-15"
      >
        <span className="text-2xl font-[Canopee] tracking-tight italic font-extrabold mr-2">Logout </span>
      </button>
      {/* Hero Section */}
      <div
        ref={heroRef}
        className="relative min-h-[100vh] w-[80%]"
        style={{
          textAlign: "center",
          color: "white",
          // marginRight: "50px",

        }}
      >
        {message && (
          <div ref={messageRef}
            className={`text-center text-lg mb-6 px-4 py-2 rounded ${messageType === 'success'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
              }`}
          >
            {message}
          </div>
        )}
        {/* {messageType === "success" && fareAmount && driverDetails && (
          <div className="text-white mt-4 text-center space-y-2">
            <p className="text-2xl font-semibold">Fare: ₹{fareAmount}</p>
            <p className="text-lg italic">Driver: {driverDetails.name}</p>
            <button
              onClick={() => {
                setSosActive(true);
                alert("🚨 SOS Alert Sent! Authorities have been notified.");
                setTimeout(() => setSosActive(false), 3000);
              }}
              className={`mt-4 px-6 py-3 rounded-full text-xl font-bold transition-all duration-300 ${sosActive
                ? "bg-red-700 scale-110"
                : "bg-red-500 hover:bg-red-600 hover:scale-105"
                }`}
            >
              🚨 SOS
            </button>
          </div>
        )} */}


        <div className="w-full absolute bottom-20 left-0">
          <h1
            className="line text-[8vw] uppercase "
            style={{
              fontWeight: "700",
              letterSpacing: "2px",
              textShadow: "0px 5px 20px rgba(0,0,0,0.6)",
            }}
          >
            <div className=" overflow-hidden select-none">
              <span className="driver-hero-text1 font-[Canopee] inline-block italic text-[#ffe600] ">B</span>
              <span className="driver-hero-text1 font-[Canopee] inline-block italic text-[#ffe600] ">O</span>
              <span className="driver-hero-text1 font-[Canopee] inline-block italic text-[#ffe600] ">O</span>
              <span className="driver-hero-text1 font-[Canopee] inline-block italic text-[#ffe600] mr-4">K</span>
              <span className="driver-hero-text1 font-[Canopee] inline-block">&nbsp;</span>
              <span className="driver-hero-text1 inline-block">Y</span>
              <span className="driver-hero-text1 inline-block">O</span>
              <span className="driver-hero-text1 inline-block">U</span>
              <span className="driver-hero-text1 inline-block">R</span>
              <span className="driver-hero-text1 inline-block">&nbsp;</span>
              <span className="driver-hero-text1 inline-block">R</span>
              <span className="driver-hero-text1 inline-block">I</span>
              <span className="driver-hero-text1 inline-block">D</span>
              <span className="driver-hero-text1 inline-block">E</span></div>
          </h1>
          <h3 className="tarini-hero1-text1 font-[font] text-5xl  uppercase italic text-shadow-lg">
            <div className="overflow-hidden select-none">
              <span className="inline-block italic">Fast •{" "}</span>
              <span className="font-[Canopee] inline-block italic text-[#ffe600] mr-1 ml-1">
                Affordable
              </span>•{" "}
              <span className="inline-block">Safe</span> </div>
          </h3>
        </div>
      </div>
      {/* Form Card */}
      <div
        ref={cardRef}
        className="font-[Helvetica] tracking-tighter leading-[1] h-screen shadow-2xl rounded-2xl select-none"
        style={{
          width: "420px",
          padding: "40px 30px",
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
          backdropFilter: "blur(50px)",
          color: "white",
        }}
      >
        <h2
          className="text-6xl tracking-normal mb-10 italic"
          style={{
            fontWeight: "700",
            fontFamily: "Delight, sans-serif",
          }}
        >
          <span className="italic uppercase mr-3 text-[#ffe600] font-[font] tracking-tighter">
            Ride
          </span>{" "}
          Details
        </h2>

        <label style={{ display: "block", marginBottom: "8px", fontSize: "20px" }}>
          Pickup Location
        </label>
        <input required
          type="text"
          placeholder="Enter pickup"
          style={inputStyle}
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
        />

        <label
          style={{
            display: "block",
            margin: "15px 0 8px",
            fontSize: "20px",
            opacity: 0.9,
          }}
        >
          Drop Location
        </label>
        <input required
          type="text"
          placeholder="Enter destination"
          style={inputStyle}
          value={drop}
          onChange={(e) => setDrop(e.target.value)}
        />
        {/* New: Passengers */}
        <label
          style={{
            display: "block",
            margin: "15px 0 8px",
            fontSize: "20px",
            opacity: 0.9,
          }}
        >
          Passengers
        </label>
        <select required
          value={passengers}
          onChange={(e) => setPassengers(e.target.value)}
          style={{
            ...inputStyle,
            padding: "10px 12px",
            fontSize: "16px",
            borderRadius: "8px",
          }}
        >
          <option className="text-zinc-800" value="1">1 Passenger</option>
          <option className="text-zinc-800" value="2">2 Passengers</option>
          <option className="text-zinc-800" value="3">3 Passengers</option>
          <option className="text-zinc-800" value="4">4 Passengers</option>
          <option className="text-zinc-800" value="5">5+ Passengers</option>
        </select>

        {/* New: Payment Method */}
        <label
          style={{
            display: "block",
            margin: "15px 0 8px",
            fontSize: "20px",
            opacity: 0.9,
          }}
        >
          Payment Method
        </label>
        <select required
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          style={{
            ...inputStyle,
            padding: "10px 12px",
            fontSize: "16px",
            borderRadius: "8px",
          }}
        >
          <option className="text-zinc-800" value="card">Credit/Debit Card</option>
          <option className="text-zinc-800" value="cash">Cash</option>
          <option className="text-zinc-800" value="upi">UPI</option>
        </select>
        <label
          style={{
            display: "block",
            margin: "15px 0 8px",
            fontSize: "20px",
            opacity: 0.9,
          }}
        >
          Ride Type
        </label>
        <button required
          id="butn"
          onClick={() => setShowCars(true)}
          className="bg-[#ffe600] text-black text-2xl font-[Canopee] italic font-bold w-full rounded-full py-2 tracking-normal cursor-pointer transition-all duration-300 mt-2"
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 8px 20px rgba(255,140,0,0.5)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          {rideType || "Choose"}
        </button>
        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-2xl font-[Delight] font-bold rounded-full mt-8 w-full"
          style={btnStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 8px 20px rgba(255,140,0,0.5)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          <span className="font-[Canopee] italic tracking-wide mr-1">Book</span> Now
        </button>
      </div>
      {mapData && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            zIndex: 5,
            fontFamily: "Inter, sans-serif",
          }}
        >
          <div
            style={{
              flex: "0 0 75%",
              width: "100%",
              overflow: "hidden",
              borderBottom: "2px solid rgba(255,255,255,0.1)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
            }}
          >
            <MapContainer
              center={[
                (mapData.pickupCoords.lat + mapData.dropCoords.lat) / 2,
                (mapData.pickupCoords.lon + mapData.dropCoords.lon) / 2,
              ]}
              zoom={13}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              <Marker position={[mapData.pickupCoords.lat, mapData.pickupCoords.lon]} />
              <Marker position={[mapData.dropCoords.lat, mapData.dropCoords.lon]} />
              <Marker
                position={[mapData.driverCoords.lat, mapData.driverCoords.lon]}
                icon={driverIcon}
              />
              <Polyline positions={mapData.routePoints} color="#ffe600" weight={5} />
            </MapContainer>
          </div>
          <div
            style={{
              flex: "0 0 25%",
              background:
                "linear-gradient(135deg, rgba(10,10,10,0.85), rgba(20,20,20,0.75))",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              color: "white",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "30px 50px",
              position: "relative",
            }}
          >
            <div style={{ textAlign: "left" }}>
              <h2 className="text-3xl font-bold text-[#ffe600] mb-3 tracking-tight">
                <span className="font-[Canopee] tracking-wider">Your</span> <span className="font-[Delight] uppercase tracking-wider">Ride</span>
              </h2>
              <p className="text-lg text-gray-200 mb-1">
                <span className="font-semibold">Driver:</span> {driverDetails?.name}
              </p>
              <p className="text-lg text-gray-200">
                <span className="font-semibold">Fare:</span> ₹{fareAmount}
              </p>
              <p className="text-lg text-gray-200">
                <span className="font-semibold">OTP:</span> {Math.floor(1000 + Math.random() * 9000)}
              </p>
            </div>
            <a href="tel:+918080263144"><button
              // onClick={() => {
              //   setSosActive(true);
              //   alert("🚨 SOS Alert Sent! Authorities have been notified.");
              //   setTimeout(() => setSosActive(false), 3000);
              // }}
              className={`absolute bottom-10 right-10 px-8 py-3 rounded-full text-xl font-bold shadow-xl transition-all duration-300 cursor-pointer ${sosActive
                  ? "bg-red-700 scale-110"
                  : "bg-gradient-to-r from-red-500 to-orange-500 hover:scale-110"
                }`}
              style={{
                color: "white",
                letterSpacing: "0.5px",
                textShadow: "0px 0px 8px rgba(0,0,0,0.4)",
                boxShadow: "0 0 25px rgba(255, 0, 0, 0.4)",
              }}
            >
              🚨 <span className="font-[Canopee] tracking-wider">SOS</span>
            </button></a>
          </div>
        </div>
      )}


      {showCars && (
        <div
          ref={overlayRef}
          className="absolute top-0 left-0 w-full h-screen z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
          style={{ transformOrigin: "center center" }}
        >
          <button
            onClick={handleClose}
            className="absolute top-6 right-10 text-white text-4xl font-bold hover:text-[#ffe600] transition"
          >
            ×
          </button>

          {/* Cards */}
          <div className="flex gap-10">
            <div onClick={() => { handleClose(); chooseRideTypeEconomy(); }}>
              <TiltedCard
                imageSrc="https://assets.lummi.ai/assets/QmeQEVXp4rUwjaYaovs5AWzbz2dS6wApNGGnPfXqBCKfYU?auto=format&w=1500"
                altText=""
                captionText="Economy"
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.2}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <p
                    className="tilted-card-demo-text
                bg-white/80
                backdrop-blur-md
                px-4
                py-2
                rounded-md
                text-black
                font-semibold
                shadow-lg
                max-w-max
                select-none ml-10 mt-5"
                  >
                    Economy
                  </p>
                }
              />
            </div>
            <div onClick={() => { handleClose(); chooseRideTypeSedan(); }}>

              <TiltedCard
                imageSrc="https://images.pexels.com/photos/27639321/pexels-photo-27639321.jpeg"
                altText=""
                captionText="Sedan"
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.2}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <p
                    className="tilted-card-demo-text
                bg-white/80
                backdrop-blur-md
                px-4
                py-2
                rounded-md
                text-black
                font-semibold
                shadow-lg
             max-w-max
             select-none ml-10 mt-5"
                  >
                    Sedan
                  </p>
                }
              />
            </div>
            <div onClick={() => { handleClose(); chooseRideTypePremium(); }}>

              <TiltedCard
                imageSrc="https://images.pexels.com/photos/3764986/pexels-photo-3764986.jpeg"
                altText=""
                captionText="Premium"
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.2}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <p
                    className="tilted-card-demo-text
                bg-white/80
                backdrop-blur-md
                px-4
                py-2
                rounded-md
                text-black
                font-semibold
                shadow-lg
                max-w-max
                select-none ml-10 mt-5"
                  >
                    Premium
                  </p>
                }
              />
            </div>
            <div onClick={() => { handleClose(); chooseRideTypeSUV(); }}>

              <TiltedCard
                imageSrc="https://assets.lummi.ai/assets/QmZrTLHxyCaHwyEzRXyXGHU4fgLLBiMuw7qCBwhnDgeMgv?auto=format&w=1500"
                altText=""
                captionText="SUV"
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.2}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <p
                    className="tilted-card-demo-text
                bg-white/80
                backdrop-blur-md
                px-4
                py-2
                rounded-md
                text-black
                font-semibold
                shadow-lg
                max-w-max
                select-none ml-10 mt-5"
                  >
                    SUV
                  </p>
                }
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
  marginBottom: "10px",
  background: "rgba(255,255,255,0.15)",
  boxShadow:
    "inset 2px 2px 5px rgba(0,0,0,0.2), inset -2px -2px 5px rgba(255,255,255,0.05)",
  backdropFilter: "blur(4px)",
};

const btnStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "20px",
  border: "none",
  cursor: "pointer",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};
