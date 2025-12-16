import Image from "next/image";
import ActivityBannerImg from "../../public/Assets/10.webp";

const ActivityBanner = () => {
  return (
    <>

    <section className="relative w-full h-screen">
      {/* Background Image */}
      <Image
        src={ActivityBannerImg}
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
         Discover Memorable Experiences & Activities
        </h1>
        <p className="text-md md:text-xl text-white max-w-5xl">
        Whether you’re seeking adventure, relaxation, or cultural connection – our resort offers unforgettable moments for every kind of traveler.
        </p>
      </div>
    </section>

    
    </>
  )
}

export default ActivityBanner