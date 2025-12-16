"use client";
import { useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import Img1 from "/public/Assets/event/IMG-20250610-WA0025.webp";
import Img2 from "/public/Assets/event/IMG-20250610-WA0027.webp";
import Img3 from "/public/Assets/event/IMG-20250610-WA0030.webp";
import Img4 from "/public/Assets/13.webp";
import Img5 from "/public/Assets/10.webp";
import Img6 from "/public/Assets/14.webp";

const images = [Img1, Img2, Img3, Img4, Img5, Img6];

const GallerySlider = () => {
  return (
    <section className="w-full py-10 px-4 relative">
      {/* Heading & Description */}
      <div className="max-w-5xl mx-auto mb-8 text-center px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-[#044D57] mb-3">
          Explore the Visual Journey
        </h2>
        <p className="text-gray-600 text-sm md:text-lg">
          Experience our finest moments captured beautifully — glide through the highlights in this curated image slider.
        </p>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        navigation={true}
        autoplay={{ delay: 3000 }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="w-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-[300px] relative rounded-[10px] overflow-hidden">
              <Image
                src={img}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Arrow Styling */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          background-color: #044D57;
          color: white;
          padding: 12px;
          border-radius: 9999px;
          width: 40px;
          height: 40px;
        }

        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 16px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
};

export default GallerySlider;
