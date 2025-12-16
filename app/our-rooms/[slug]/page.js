// app/our-rooms/[slug]/page.js

import DeluxeSlider from "../../../components/Our Rooms/DeluxeSlider";
import RoomAmenities from "../../../components/RoomTypes/RoomAmenities1";
import DeluxeDetails from "../../../components/Our Rooms/DeluxeDetails";
import OurRoomBooking from "../../../components/Our Rooms/OurRoomsBooking";
import Carousel from "@/components/Carousel";
import OurRoomGallery from "../../../components/Our Rooms/OurRoomsGallery";
import OurRoomsOptions from "../../../components/Our Rooms/OurRoomsOptions";

export async function generateStaticParams() {
  return [
    { slug: "deluxe-room" },
    { slug: "kalpavriksha-kaksh-the-tree-house" },
    { slug: "executive-room" },
  ];
}

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <DeluxeSlider />
      <DeluxeDetails />
      <RoomAmenities />
      <OurRoomBooking />
      <Carousel />
      <OurRoomGallery />
      <OurRoomsOptions />
    </div>
  );
}
