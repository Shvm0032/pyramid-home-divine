"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Experience = () => {
  const router = useRouter();
  return (
    <section
      className="w-full bg-cover bg-center py-16 px-4"
      style={{
        backgroundImage: "url('/Assets/leaves.webp')",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left Content */}
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold mb-2 text-[#044D57]">
            Experience Our Exclusive Rooms at
          </h2>

      
           <h1
                className="relative text-3xl md:text-5xl border-yellow-400  text-yellow-400 font-bold mb-8 "
                style={{
                  textShadow: `-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000`,
                }}
              >
                Pyramid Home Divine
              </h1>

          <p className="text-lg md:text-xl mb-6 font-semibold text-black]">
            Escape to the foothills of the Himalayas with our curated collection
            of premium resorts. Surrounded by nature and comfort, each
            destination offers a unique blend of tranquility, elegance, and
            hospitality.
          </p>

          <button className="bg-[#044D57] hover:bg-black text-white font-semibold px-6 py-3 rounded-md transition-all duration-300 transform hover:scale-95" onClick={()=>router.push('/room-type')}>
            View More
          </button>
        </div>

        {/* Right Images with hover dim effect */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="w-full h-60 relative rounded-lg overflow-hidden group">
            <Image
              src="/Assets/9.webp"
              alt="Top Image"
              fill
              className="object-cover transition-all duration-300 group-hover:brightness-75"
            />
          </div>
          <div className="flex gap-4">
            <div className="w-1/2 h-40 relative rounded-lg overflow-hidden group">
              <Image
                src="/Assets/2.webp"
                alt="Bottom Left"
                fill
                className="object-cover transition-all duration-300 group-hover:brightness-75"
              />
            </div>
            <div className="w-1/2 h-40 relative rounded-lg overflow-hidden group">
              <Image
                src="/Assets/10.webp"
                alt="Bottom Right"
                fill
                className="object-cover transition-all duration-300 group-hover:brightness-75"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
