import Image from "next/image";
import Img1 from "../../public/Assets/6.webp";
import Img2 from "../../public/Assets/11.webp";

const WhoWeAre = () => {
  return (
    <section className="bg-white py-16 px-4">
      {/* Heading & Description */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          WHO ARE WE?
        </h2>
        <p className="text-md text-gray-600">
          When your life is filled with the desire to see the holiness and
          positivity in everyday life, something magical happens; an ordinary
          life becomes extraordinary, and the very process of life begins to
          nourish your soul.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column */}
        <div className="flex flex-col">
          <Image
            src={Img1}
            alt="Our Team"
            className="rounded-lg shadow-lg mb-3 w-full"
            width={500}
            height={400}
          />
          <p className="text-gray-700">
            PHD provides a peaceful place where you can meditate, indulge in
            fresh vegetarian food, do Yoga, learn about natural alternative
            methods for fighting health problems and immerse yourself in the
            positive well-being of your mind, body, and soul. Surrounded by lush
            greenery and mountain views of the Himalayas, the resort is the
            perfect place to give you and your family a time filled with peace,
            tranquility, and happiness.
          </p>
        </div>

        {/* Right Column */}
        <div className="flex flex-col">
          <p className="text-gray-700 mb-3">
            Established in 2015, Pyramid Home Divine (PHD) is one of the most
            recently developed wellness centre in Uttrakhand, India. Nestled
            cozily in the enchanting foothills of Mussoorie, about 17 km away
            from the main city of Dehradun, PHD is a holistic resort based on
            the science of Pyramids. The resort is built to enhance positive
            energies of the guests through the pyramid-shaped roofs or domes.
            For centuries we have found the domes and pyramids on our temples
            believed to help channel positive energy to the Universe and in
            return receive positive cosmic energy in the manifold. It has been
            an integral part of Holistic beliefs, in both Indian as well as the
            Egyptian Civilizations. The resort is founded on the principles of
            Hinduism and Spirituality that help you to attain peace, health, and
            prosperity.
          </p>
          <Image
            src={Img2}
            alt="Our Mission"
            className="rounded-lg shadow-lg w-full"
            width={500}
            height={300}
          />
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
