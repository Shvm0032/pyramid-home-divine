"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

import GalleryBanner1 from "/public/Assets/event/IMG-20250610-WA0025.webp";
import GalleryBanner2 from "/public/Assets/event/IMG-20250610-WA0026.webp";
import GalleryBanner3 from "/public/Assets/event/IMG-20250610-WA0027.webp";
import GalleryBanner4 from "/public/Assets/event/IMG-20250610-WA0029.webp";

const images = [GalleryBanner1, GalleryBanner2, GalleryBanner3, GalleryBanner4];

const GalleryBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[50vh] md:h-screen overflow-hidden">
      {/* Background Image Slider */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-0" : "opacity-0"
          }`}
        >
          <Image
            src={img}
            alt={`Banner ${index + 1}`}
            fill
            className="object-cover w-full h-full"
            priority={index === currentIndex}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mt-[80px] md:mt-[150px] text-white mb-3">
          Our Moments, Captured
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-5xl">
          Explore a visual journey through our cherished memories and special events.
        </p>
      </div>
    </section>
  );
};

export default GalleryBanner;
