import { FaArrowRight } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const ActivityBookingBanner = () => {
  const router = useRouter();
  return (
    <>
      <section
        className="w-full bg-center bg-repeat py-20 px-4"
        style={{
          backgroundImage: "url('/Assets/bg.jpg')",
        }}
      >
        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden">
          {/* Background image with overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{
              backgroundImage: "url('/Assets/14.webp')",
            }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-40 z-10" />

          {/* Content */}
          <div className="relative z-20 p-10 text-center flex items-center justify-center flex-col">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Your Dream Getaway Awaits!
            </h2>
            <button
              className="bg-[#044D57] text-white px-6 py-3 rounded-md font-medium 
                   hover:bg-black hover:text-white  flex gap-2 items-center justify-center
                   transform transition-all duration-300 hover:scale-90"
            onClick={()=>router.push('/booking/#booking-form')}>
              
              Book Now <FaArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ActivityBookingBanner;
