"use client";
import { Wifi, Tv, Sofa, ShowerHead, Bell, } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { BiMaleFemale } from "react-icons/bi";
import { TbAirConditioning } from "react-icons/tb";


const amenities = [
  {
    icon: <Wifi className="w-10 h-10 text-[#044D57]" />,
    title: "High-Speed Wi-Fi",
    description: "Stay seamlessly connected with complimentary high-speed internet access available throughout the property.",
  },
  {
    icon: <Tv className="w-10 h-10 text-[#044D57]" />,
    title: "Television",
    description: "Enjoy your favorite shows and movies with in-room television, offering a range of entertainment channels for a relaxing stay.",
  },
  {
    icon: <Sofa className="w-10 h-10 text-[#044D57]" />,
    title: "Seating area",
    description: "Relax and unwind in our comfortable seating area, designed for casual conversations, reading, or simply enjoying the serene surroundings.",
  },
  {
    icon: <ShowerHead className="w-10 h-10 text-[#044D57]" />,
    title: "Geyser with hot and cold water",
    description: "Enjoy 24/7 access to hot and cold water with our in-room geyser, ensuring a comfortable and refreshing bathing experience anytime.",
  },
  {
    icon: <BiMaleFemale className="w-10 h-10 text-[#044D57]"/>,
    title: "Toiletries",
    description: "Complimentary toiletries provided for your convenience, including essentials like soap, shampoo, conditioner, and more for a hassle-free stay.",
  },
  {
    icon: <Bell className="w-10 h-10 text-[#044D57]" />,
    title: "Room service and housekeeping",
    description: "Enjoy clean rooms and prompt service with our daily housekeeping and room service facilities.",
  },
  {
    icon: <TbAirConditioning className="w-10 h-10 text-[#044D57]"/>,
    title: "Air conditioning",
    description: "Stay cool and comfortable with efficient in-room air conditioning for a pleasant stay.",
  },
];

const RoomAmenities1 = () => {
  return (
    <section id="room-amenties"
      className="relative bg-repeat bg-center py-24 px-4"
      style={{
        backgroundImage: "url('/Assets/roomamenities22.jpg')",
        backgroundSize: "300px", // You can adjust size to suit clarity
      }}
    >
      <div className="absolute inset-0 bg-white bg-opacity-60"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center text-black">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4"
        >
          Room Amenities
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-md max-w-4xl mx-auto mb-12"
        >
          All our rooms are equipped with thoughtfully curated amenities to ensure a relaxed and comfortable stay for every guest.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white text-gray-800 border border-[#044D57] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomAmenities1;
