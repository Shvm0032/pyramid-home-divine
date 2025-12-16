import Image from "next/image"


const ResortHeroSection = () => {
  return (
   <>
    <div className="relative h-[500px] overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-fixed custom-parallax"
        style={{ backgroundImage: "url('../../Assets/9.webp')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content on top */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[70vh] md:h-[80vh] text-center px-4">
        <h2 className="text-2xl md:text-5xl font-bold text-white mb-4">
          Experience World-Class Resort Facilities
        </h2>
        <p className="text-md md:text-xl text-white max-w-4xl">
         Discover a range of luxurious amenities designed for your comfort and relaxation — from serene spas and gourmet dining to state-of-the-art fitness centers and breathtaking views.
        </p>
      </div>
    </div> 
   </>
  )
}

export default ResortHeroSection