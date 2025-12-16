"use client";
import AboutBanner from "../../components/About/AboutBanner";
import WhoWeAre from "../../components/About/WhoWeAre";
import OurFounders from "../../components/About/OurFounder";
import OurVision from "../../components/About/OurVision ";


export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
     <AboutBanner/>
     <WhoWeAre/>
     <OurFounders/>
     <OurVision/>
      
    </div>
  )
};