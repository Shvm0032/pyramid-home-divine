"use client";
import { useState } from "react";
import Masonry from "react-masonry-css";
import ModalImage from "react-modal-image";
import Image from "next/image";

import Img1 from "/public/Assets/11.webp";
import Img2 from "/public/Assets/13.webp";
import Img3 from "/public/Assets/10.webp";
import Img4 from "/public/Assets/9.webp";
import Img5 from "/public/Assets/1.webp";
import Img6 from "/public/Assets/2.webp";
import Img7 from "/public/Assets/3.webp";
import Img8 from "/public/Assets/4.webp";
import Img9 from "/public/Assets/5.webp";
import Img10 from "/public/Assets/diluxe room/IMG-20250610-WA0013.webp";
import Img11 from "/public/Assets/diluxe room/IMG-20250610-WA0014.webp";
import Img12 from "/public/Assets/diluxe room/IMG-20250610-WA0019.webp";
import Img13 from "/public/Assets/diluxe room/IMG-20250610-WA0020 (1).webp";
import Img14 from "/public/Assets/diluxe room/IMG-20250610-WA0021 (1).webp";

const allImages = [
  Img1, Img2, Img3, Img4, Img5, Img6,
  Img7, Img8, Img9, Img10, Img11, Img12,
  Img13, Img14
];

const GalleryAll = () => {
  const [visibleCount, setVisibleCount] = useState(10);

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 10, allImages.length));
  };

  const showLess = () => {
    setVisibleCount(10);
  };

  const breakpointColumnsObj = {
    default: 4,
    1024: 3,
    768: 2,
    480: 1,
  };

  return (
    <>
      <section className="w-full px-4 py-12 bg-gray-50">
        {/* Heading & Description */}
        <div className="max-w-5xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#044D57] mb-3">Gallery Highlights</h2>
          <p className="text-gray-600 text-md md:text-lg">
            Browse through our image collection arranged in a clean grid layout — every picture tells a story.
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="w-full mx-auto">
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="flex gap-4"
            columnClassName="my-masonry-grid_column"
          >
            {allImages.slice(0, visibleCount).map((img, index) => (
              <div key={index} className="rounded-[10px] overflow-hidden mt-4">
                <ModalImage
                  small={img.src}
                  large={img.src}
                  alt={`Image ${index + 1}`}
                  className="rounded-[10px] w-full h-auto"
                  hideDownload={true}
                  hideZoom={false}
                />
              </div>
            ))}
          </Masonry>
        </div>

        {/* Load More / Show Less Buttons */}
        <div className="text-center mt-10 space-x-4">
          {visibleCount < allImages.length && (
            <button
              onClick={loadMore}
              className="bg-[#044D57] text-white px-6 py-2 rounded-full hover:bg-black transition"
            >
              Load More
            </button>
          )}

          {visibleCount > 10 && (
            <button
              onClick={showLess}
              className="bg-gray-300 text-black px-6 py-2 rounded-full hover:bg-gray-500 transition"
            >
              Show Less
            </button>
          )}
        </div>
      </section>

      {/* Custom styling to fix top margin on masonry */}
      <style jsx global>{`
        .my-masonry-grid_column > div {
          margin-top: 16px;
        }
      `}</style>
    </>
  );
};

export default GalleryAll;
