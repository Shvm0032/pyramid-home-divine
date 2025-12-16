
"use client";
import RoomBanner from "/components/RoomTypes/RoomBanner";
import RoomSection from "@/components/RoomSection";
import Carousel from "@/components/Carousel";
import RoomAmenities1 from "/components/RoomTypes/RoomAmenities1";



export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
     <RoomBanner />
     <RoomSection/>
     <Carousel/>
     <RoomAmenities1/>
      
    </div>
  )
};