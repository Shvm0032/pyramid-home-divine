
"use client";
import ResortFacilities from "../../components/Resort Facilities/ResortHeroSection";
import ResortFacilityLists from "../../components/Resort Facilities/ResortFacilityList";


export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
    <ResortFacilities/>
    <ResortFacilityLists/>
    </div>
  )
};