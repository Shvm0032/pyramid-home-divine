"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function OurRoomsOptions() {
  const { slug } = useParams();

  const rooms = [
    {
      id: 1,
      slug: "deluxe-room",
      title: "Deluxe Room",
      description:
        "Our Deluxe Room offers a cozy double bed and is thoughtfully designed for comfort and simplicity. Covering 196 sq. ft., the room opens up to refreshing natural views, creating a peaceful and rejuvenating atmosphere—ideal for couples or solo travelers seeking calm and clarity.",
      image: "/Assets/diluxe room/IMG-20250610-WA0020 (1).webp",
      price: "₹",
      amenities: ["Size : 196 sq. ft", "Suitable for 2 Adults"],
      link: "/our-rooms/deluxe-room",
    },
    {
      id: 2,
      slug: "kalpavriksha-kaksh-the-tree-house",
      title: "Kalpavriksha Kaksh (The Tree House)​",
      description:
        "An elevated and uniquely crafted space near the spa and pool. Offers a close-to-nature experience without compromising on modern comforts.",
      image: "/Assets/1.webp.bv.webp",
      price: "₹",
      amenities: ["Size : 280 sq. ft", "Suitable for 2 Adults"],
      link: "/our-rooms/kalpavriksha-kaksh-the-tree-house",
    },
    {
      id: 3,
      slug: "executive-room",
      title: "Executive rooms",
      description:
        "Experience comfort and convenience in our spacious Executive Room, designed with a cozy double bed ideal for two adults. The room features a well-planned layout with a separate kitchen counter—perfect for light cooking or extended stays. A calm, clean space infused with positive energy for a peaceful retreat.",
      image: "/Assets/executive room/2.webp",
      price: "₹",
      amenities: ["Size : 294 sq. ft", "Suitable for 2 Adults"],
      link: "/our-rooms/executive-room",
    },
  ];

  const filteredRooms = rooms.filter((room) => room.slug !== slug);

  const truncateText = (text, maxWords = 8) => {
    const words = text.split(" ");
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(" ") + "...";
  };

  return (
    <section className="py-16 bg-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Other Rooms You Might Like
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our other accommodations that offer the same comfort and energy.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 gap-8 md:px-40">
          {filteredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 right-4 bg-[#044D57] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {room.price}/night
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3 h-16 leading-snug line-clamp-2">
                  {room.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {truncateText(room.description, 8)}
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <Link href={room.link} passHref>
                  <button className="w-full bg-[#044D57] text-white py-3 px-6 rounded-full font-semibold transform transition-all duration-300 hover:bg-black hover:scale-95">
                    Read More
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
