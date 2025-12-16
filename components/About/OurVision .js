import Image from "next/image";
import VisionImg from "../../public/Assets/14.webp"; // Replace with your image path

const OurVision = () => {
  return (
    <section className="bg-white py-16 px-4">
      {/* Heading & Description */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          OUR VISION
        </h2>
        <p className="text-md text-gray-600">
          At our homestay, we envision creating a peaceful, welcoming space where every guest feels at home—away from home. Our goal is to offer authentic local experiences blended with modern comfort, ensuring that every stay becomes a cherished memory. We are committed to promoting sustainable tourism, preserving local culture, and building genuine connections with each visitor.
        </p>
      </div>

      {/* Text Left, Image Right */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Text */}
        <div className="flex flex-col justify-center">
            <h3 className="text-[#54595f] text-lg font-semibold mb-3">To liberate your mind, body & soul...</h3>
          <p className="text-gray-700 text-md leading-relaxed">
            At Pyramid Home Divine, we believe in the transformative power of peaceful surroundings,
            spiritual discipline, and a strong connection to nature. Our vision is to inspire individuals
            to embrace a lifestyle of balance, mindfulness, and positivity. Through our unique blend of
            natural beauty, pyramid energy architecture, and ancient Vedic wisdom, we strive to offer a
            sanctuary for those seeking clarity, healing, and a deeper understanding of the self.
          </p>
        </div>

        {/* Right: Image */}
        <div className="w-full h-full">
          <Image
            src={VisionImg}
            alt="Our Vision"
            className="w-full h-[300px] object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default OurVision;
