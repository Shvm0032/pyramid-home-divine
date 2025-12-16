import Image from "next/image";
import FounderImg from "../../public/Assets/Picture10.webp"; // ✅ Replace with your image path

const OurFounder = () => {
  return (
    <section className="bg-gray-100 py-16 px-4" id="ourfounder">
      {/* Section Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          OUR FOUNDER
        </h2>
        <p className="text-md text-gray-600">
         “We created Pyramid Home Divine as a sacred space where ancient energy meets modern healing — a place to rediscover peace, purpose, and the power within you.” — <span className="text-[#044D57] font-semibold">Satish & Ruchi Agarwal, Founders</span>
        </p>
      </div>

      {/* Image + Text Row */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
        {/* Left: Image */}
        <div className="w-full h-full">
          <Image
            src={FounderImg}
            alt="Founder"
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Right: Text */}
        <div className="flex flex-col justify-center bg-white rounded-lg shadow-lg p-6">
          <p className="text-gray-700 text-md leading-relaxed pb-2">
            Satish has devoted years to studying, learning and observing pyramids and their positive energy and then, using them in day to day lives. Ruchi is an integral part of this holistic resort and manages all daily operations and is also the ‘creative mind’ behind all activities undertaken by the resort. Mr. Satish Agarwal is also a Pyramid meditation master and a professional Pyra Vastu Consultant. He regularly conducts workshops globally on these topics. You can find him on you-tube talking eloquently on these subjects of his passion. For him, PHD is his dream come true with the strong support of his wife.
          </p>
          <p className="text-gray-700 text-md leading-relaxed">Their aim is to relieve pain, distress, and disease such as a migraine, depression, obesity, diabetes, blood pressure, spondylosis, insomnia, stress, frozen shoulder, memory loss constantly occurring through our present lifestyle with Ayurveda, meditation, the concept of Pyramid and Pyra Vastu among other things. They firmly believe that antibiotics are silent killers that can be damaging to organs like liver, kidney, and heart and therefore, PHD can be a healing centre through Ayurveda and Spirituality.</p>
        </div>
      </div>
    </section>
  );
};

export default OurFounder;
