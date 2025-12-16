"use client";
import { useState } from "react";
import Image from "next/image";
import img from "../../public/Assets/Picture24.png.bv.webp";

const images = [
  "../../Assets/transform/Picture1.png",
  "../../Assets/transform/Picture2.png",
  "../../Assets/transform/Picture7.png",
  "../../Assets/Picture21.webp",
  "../../Assets/agni.webp",
  "../../Assets/pool.webp",
  "../../Assets/conference.webp",
  "../../Assets/billards.jpg",
  "../../Assets/meditation.webp",
  "../../Assets/Picture24.png.bv.webp",
];

const ActivityGallery = () => {
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedImage, setSelectedImage] = useState(null);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };
  return (
    <>
      <section className="w-full px-6 py-12 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Moments in Motion</h2>
          <p className="text-gray-600 mb-10">
            Explore vibrant snapshots of adventure, fun, and unforgettable
            memories.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {images.slice(0, visibleCount).map((src, index) => (
              <div
                key={index}
                className="cursor-pointer overflow-hidden rounded-lg"
                onClick={() => setSelectedImage(src)}
              >
                <Image
                  src={src}
                  alt={`Gallery image ${index + 1}`}
                  width={400}
                  height={300}
                  className="object-cover w-full h-48 rounded-lg hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {visibleCount < images.length && (
            <button
              onClick={loadMore}
              className="mt-8 px-6 py-2 bg-yellow-500 text-white font-semibold rounded hover:bg-[#044D57] hover:text-white  transform transition-all duration-300 hover:scale-90"
            >
              Load More
            </button>
          )}

          {/* Modal Overlay */}
          {selectedImage && (
            <div
              className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
              onClick={() => setSelectedImage(null)}
            >
              <div className="relative max-w-4xl w-full p-4">
                <Image
                  src={selectedImage}
                  alt="Selected"
                  width={1000}
                  height={800}
                  className="rounded-lg w-full h-auto max-h-[80vh] object-contain"
                />
                <button
                  className="absolute top-2 right-2 text-white text-xl bg-black bg-opacity-50 px-3 py-1 rounded"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default ActivityGallery;
