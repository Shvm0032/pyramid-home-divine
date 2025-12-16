
"use client";
import EventsHeroSection from "../../components/Events & Wedding/EventsHeroSection";
import EventsCards from "../../components/Events & Wedding/EventsCards";
import FoodBeverages from "../../components/Events & Wedding/FoodBeverage";
import EventsGallery from "../../components/Events & Wedding/EventsGallery";

export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
    <EventsHeroSection/>
    <EventsCards/>
    <FoodBeverages/>
    <EventsGallery/>
    </div>
  )
};