
"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import DeluxeBanner1 from "/public/Assets/diluxe room/IMG-20250610-WA0014.webp";
import DeluxeBanner2 from "../../public/Assets/1.webp.bv.webp";
import DeluxeBanner3 from "../../public/Assets/executive room/2.webp";
import { useState,useEffect } from "react";

const DeluxeSlider = () => {
  const [room,setRoom] = useState(null);
    const { slug } = useParams();

const RoomData = [
  {
    id : "deluxe-room",
    heading : 'Deluxe Room – Where Comfort Meets Elegance',
    disc : 'Experience the perfect blend of luxury, style, and relaxation in our well-appointed Deluxe Room — designed for your ultimate comfort.',
    img : DeluxeBanner1
  },
  {
    id : "kalpavriksha-kaksh-the-tree-house",
    heading : 'Kalpavriksha Kaksh (The Tree House)​',
    disc : 'An elevated wooden retreat nestled among trees, offering peace, fresh air, and a close-to-nature experience.',
    img : DeluxeBanner2
  },
  {
    id : "executive-room",
    heading : 'Executive rooms-Experience Refined Living',
    disc : 'Our Executive Rooms offer the perfect blend of comfort and sophistication, ideal for both business and leisure travelers. Enjoy modern amenities, stylish interiors, and a peaceful stay.',
    img : DeluxeBanner3
  }
]

useEffect(() => {
  if (!slug) return;

  const matchedRoom = RoomData.find((item) => item.id.toString() === slug);
  if (matchedRoom) {
    setRoom(matchedRoom);
  }
}, [slug]);
// console.log(room);
  return (
    <section className="relative w-full h-[100vh] md:h-screen overflow-hidden">
      {/* Single Background Image */}
      <Image
        src={room?.img}
        alt="Deluxe Room Banner"
        fill
        className="object-cover w-full h-full"
        priority
        sizes="100vw"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mt-[80px] md:mt-[150px] text-white mb-3">
         {room?.heading}
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-5xl">
          {room?.disc}
        </p>
      </div>
    </section>
  );
};

export default DeluxeSlider;
