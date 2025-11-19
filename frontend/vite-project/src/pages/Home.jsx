import React, { useEffect } from 'react'
import HomeHero from '../components/Home/HomeHero'
import HomeVideo from '../components/Home/HomeVideo'
import HomeAboutUs from '../components/Home/HomeAboutUs'
import HomeFrontPage from '../components/Home/HomeFrontPage'
import HomeHero1 from '../components/Home/HomeHero1'
import HomeBottom from '../components/Home/HomeBottom'
import Footer from './Footer'
import Loader from '../components/Home/Loader'
import ScrollingVideo from '../components/Home/ScrollingVideo'
import Drivers from '../components/Home/Drivers'
import gsap from 'gsap'
// ffmpeg -i Tarini-CarVideo.mp4 -qscale:v 2 frames/frame_%04d.jpg

const Home = () => {
  return (
    <div id='home'>
      <Loader />
      <HomeFrontPage />
      <HomeHero />
      <HomeVideo />
      <HomeHero1 />
      <HomeAboutUs />
      <HomeBottom />
      <ScrollingVideo/>
      <Drivers />
      <Footer />
    </div>
  )
}

export default Home
