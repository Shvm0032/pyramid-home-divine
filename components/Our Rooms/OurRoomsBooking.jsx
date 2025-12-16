"use client";
import { FaArrowRight } from "react-icons/fa6";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";

import RoomsBanner1 from "../../public/Assets/diluxe room/IMG-20250610-WA0020 (1).webp";
import RoomsBanner2 from "../../public/Assets/1.webp.bv.webp";
import RoomsBanner3 from "../../public/Assets/executive room/1 (1).webp";

const OurRoomsBooking = () => {
  const router = useRouter();
  const { slug } = useParams();
  const [banner, setBanner] = useState(null);

  const RoomBookingBanner = [
    {
      id: "deluxe-room",
      heading: "Ready to Stay in Luxury?",
      disc: "Book your Deluxe Room today and enjoy unmatched comfort.",
      img: RoomsBanner1,
    },
    {
      id: "kalpavriksha-kaksh-the-tree-house",
      heading: "Nature Awaits You!",
      disc: "Book your Tree House today and live among the trees.",
      img: RoomsBanner2,
    },
    {
      id: "executive-room",
      heading: "Experience Refined Living",
      disc: "Book your Executive Room now for a business-class stay.",
      img: RoomsBanner3,
    },
  ];

  useEffect(() => {
    if (!slug) return;

    const matchedRoom = RoomBookingBanner.find((item) => item.id === slug);
    if (matchedRoom) {
      setBanner(matchedRoom);
    }
  }, [slug]);

  return (
    <>
      <section className="w-full bg-center bg-cover py-20 px-4 relative">
        {/* Dynamic Background Image */}
        {banner && (
          <div className="absolute inset-0 z-0">
            <img
              src={banner.img.src}
              alt={banner.heading}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-40" />
          </div>
        )}

        {/* Content */}
        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden z-10">
          <div className="relative z-20 p-10 text-center bg-[#044D57] bg-opacity-60 flex items-center justify-center flex-col">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {banner?.heading || "Your Dream Getaway Awaits!"}
            </h2>
            <p className="text-1xl md:text-2xl text-white mb-6">
              {banner?.disc || "Book now and experience unmatched luxury."}
            </p>
            <button
              className="bg-[#F3C70A] text-black px-6 py-3 rounded-md font-medium 
                hover:bg-black hover:text-white flex gap-2 items-center justify-center
                transform transition-all duration-300 hover:scale-90"
              onClick={() => router.push("/booking")}
            >
              Book Now <FaArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurRoomsBooking;
