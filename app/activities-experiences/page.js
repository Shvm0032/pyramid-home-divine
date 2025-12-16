
"use client";
import ActivityBanner from "../../components/Activities & Experiences/ActivityBanner";
import ActivityHoverImg from "../../components/Activities & Experiences/ActivityHoverImg";
import ActivityCarousel from "../../components/Activities & Experiences/ActivityCarousel";
import ActivityGallery from "../../components/Activities & Experiences/ActivityGallery";
import ActivityBookingBanner from "../../components/Activities & Experiences/ActivityBookingBanner";

export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
     <ActivityBanner/>
     <ActivityHoverImg/>
     <ActivityCarousel/>
     <ActivityGallery/>
     <ActivityBookingBanner/>
    </div>
  )
};