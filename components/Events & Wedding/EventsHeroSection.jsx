 "use client"; // for client-side rendering (if using App Router)

import { useEffect, useState } from "react";

const backgroundImages = [
  "../../Assets/event/IMG-20250610-WA0027.webp",
  "../../Assets/event/IMG-20250610-WA0030.webp",
  "../../Assets/event/IMG-20250610-WA0026.webp",
];

const EventsHeroSection = () => {
     const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // change every 5 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <>
    <section
      className="relative h-[500px] md:h-[600px] flex items-center justify-center text-center text-white transition-all duration-1000"
      style={{
        backgroundImage: `url(${backgroundImages[currentIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-10 max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
         Weddings & Events, Redefined
        </h2>
        <p className="text-md md:text-xl text-gray-200">
          Celebrate your special moments in a setting that blends natural beauty with luxury. From intimate weddings to grand celebrations and corporate retreats, we craft every event with precision, passion, and unforgettable charm.
        </p>
      </div>
    </section>
    </>
  )
}

export default EventsHeroSection