import Image from "next/image";
import BannerImg from "../../public/Assets/2.webp";

const AboutBanner = () => {
  return (
    <section className="relative w-full h-[50vh] md:h-screen">
      {/* Background Image */}
      <Image
        src={BannerImg}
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
          Discover Pyramid Home Divine
        </h1>
        <p className="text-md md:text-xl text-white max-w-3xl">
        Established in 2015, PHD is a holistic wellness retreat in Selaqui Dehradun, harnessing pyramid energy for healing.
        </p>
      </div>
    </section>
  );
};

export default AboutBanner;
