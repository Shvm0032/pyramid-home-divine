import Image from "next/image";
import GalleryBannerImg from "/public/Assets/4.webp";

const ReviewsBanner = () => {
  return (
    <section className="relative w-full h-[50vh] md:h-[80vh]">
      {/* Background Image */}
      <Image
        src={GalleryBannerImg}
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4">
        <h1 className="text-2xl md:text-4xl font-bold mt-[100px] md:mt-[150px] text-white mb-3">
          What Our Happy Guests Say About Us
        </h1>
        <p className="text-md md:text-xl text-white max-w-6xl font-semibold">
        Discover what makes our resort special through the words of our delighted guests. From peaceful stays to unforgettable experiences, hear it straight from those who’ve stayed with us.
        </p>
      </div>
    </section>
  );
};

export default ReviewsBanner;
