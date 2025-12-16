"use client";
import Image from "next/image";
import BgImage from "/public/Assets/2.webp";
import { useRouter } from "next/navigation";

const ReviewsCTABanner = () => {
  const router = useRouter();
  return (
    <section className="w-full px-4 py-10">
      <div className="relative max-w-[1300px] h-[500px] md:h-[600px] mx-auto rounded-[10px] overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <Image
          src={BgImage}
          alt="Banner Background"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
           Your Luxury Escape Awaits
          </h2>
          <p className="text-white text-md md:text-xl mb-6">
            Experience unmatched comfort and elegance—book your stay at our serene retreat today.
          </p>
          <button className="bg-[#044D57] text-white hover:bg-black  font-semibold px-6 py-3 rounded-full transition-transform duration-300 hover:scale-90" onClick={()=>router.push('/booking/#booking-form')}>
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCTABanner;
