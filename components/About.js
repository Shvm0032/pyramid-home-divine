"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SampleImage from "../public/Assets/13.webp"; // Replace with your image path
import { Router } from "lucide-react";
import { useRouter } from "next/navigation";

const About = () => {
  const router = useRouter();
  return (
    <>
      <section className="bg-white py-16 px-0 mx-2 md:px-8">
        {/* Top Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            About us
          </h2>
        </div>

        {/* Content Row */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Left Text Content */}
          <motion.div
            className="flex flex-col justify-center bg-gray-100 rounded-2xl p-6 md:p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              Pyramid Home Divine
            </h3>
            <p className="text-gray-700 mb-6 md:text-lg">
              Welcome to Pyramid Home Divine (PHD) – a holistic wellness resort
              nestled in the peaceful foothills of Mussoorie, just 17 km from
              Dehradun, Uttarakhand. Founded in 2015, PHD is inspired by ancient
              Indian and Egyptian sciences that emphasize the power of pyramid
              energy for healing and spiritual growth. Every dome and structure
              here is designed to attract positive cosmic energy, promoting
              peace, health, and balance. Surrounded by lush greenery and
              Himalayan views, we offer a sanctuary for meditation, yoga,
              vegetarian food, and natural healing therapies. Whether you’re on
              a personal wellness journey or seeking mindful family time, PHD is
              your path to inner harmony.
            </p>
            <button className="w-max bg-[#044D57] text-white font-semibold px-6 py-2 rounded-md transition-all duration-300 hover:bg-black hover:text-white hover:scale-90" onClick={()=>router.push('/about')}>
              Read More
            </button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="rounded-2xl overflow-hidden flex items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Image
              src={SampleImage}
              alt="Experience"
              className="w-full h-full object-cover"
              width={600}
              height={400}
            />
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
