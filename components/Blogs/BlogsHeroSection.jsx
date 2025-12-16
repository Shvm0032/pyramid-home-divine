"use client"; // Required if using App Router (Next.js 13+)

import { useEffect, useState } from "react";

const images = [
  "../../Assets/1.webp",
  "../../Assets/2.webp",
  "../../Assets/3.webp",
];

const BlogsHeroSection = () => {
     const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000); // every 5 sec

    return () => clearInterval(interval);
  }, []);
  return (
   <>

    <section
      className="relative h-[300px] md:h-[400px] flex items-center justify-center text-white text-center transition-all duration-1000 rounded-b-[10px] overflow-hidden"
      style={{
        backgroundImage: `url(${images[index]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>

      {/* Heading Content */}
      <div className="relative z-10 px-4 md:px-8">
        <h2 className="text-3xl md:text-5xl font-bold">
           Explore Our Latest Blogs
        </h2>
      </div>
    </section>

   </>
  )
}

export default BlogsHeroSection