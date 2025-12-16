import Image from "next/image";
import RoomBannerImg from "../../public/Assets/11.webp";

const RoomBanner = () => {
  return (
    <section className="relative w-full h-[50vh] md:h-screen">
      {/* Background Image */}
      <Image
        src={RoomBannerImg}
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
          Discover Your Perfect Stay
        </h1>
        <p className="text-md md:text-xl text-white max-w-4xl">
          Explore a variety of thoughtfully designed room types tailored to your
          comfort. Whether you’re seeking cozy simplicity or luxurious elegance,
          our accommodations offer the perfect blend of style, convenience, and
          relaxation.
        </p>
      </div>
    </section>
  );
};

export default RoomBanner;
