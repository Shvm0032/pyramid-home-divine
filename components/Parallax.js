"use client";
import { useRouter } from "next/navigation";

const Parallax = () => {
  const router = useRouter();
  return (
    <section
      className="relative bg-fixed bg-center bg-cover py-32 px-4"
      style={{
        backgroundImage: "url('/Assets/15.webp')",
      }}
    >
      {/* ✅ Dimmed Overlay */}
      {/* <div className="absolute inset-0 bg-black/40 z-0"></div> */}

      {/* ✅ Content */}
      <div className="relative z-10 max-w-3xl mx-auto bg-[#044D57]/40 backdrop-blur-md text-white p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Experience More Than Just a Stay
        </h2>
        <p className="text-lg mb-6 text-center">
          From personalized services to exclusive comforts, every moment at
          our resort is crafted to offer you unmatched luxury. Make your
          getaway truly unforgettable with privileges reserved just for you.
        </p>

        {/* ✅ Centered Button */}
        <div className="text-center">
          <button className="bg-[#044D57] text-white font-semibold px-6 py-3 rounded-md hover:bg-yellow-400 transition-all duration-300 hover:scale-95" onClick={()=>router.push('/booking/#booking-form')}>
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Parallax;
