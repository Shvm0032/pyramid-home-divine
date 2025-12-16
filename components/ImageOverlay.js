"use client";
import { motion } from 'framer-motion';

export default function ImageOverlay() {
  const images = [
    {
      id: 1,
      title: "FULL MOON MEDITATION",
      // subtitle: "Begin your day with tranquility",
      image: "/Assets/transform/Picture6.png"
    },
    {
      id: 2,
      title: "SATWIK FOOD",
      // subtitle: "Explore the great outdoors",
      image: "/Assets/transform/Picture3.png"
    },
    {
      id: 3,
      title: "CHAKRA HEALING",
      // subtitle: "Rejuvenate mind, body & soul",
      image: "/Assets/transform/Picture1.png"
    },
    {
      id: 4,
      title: "SERENITY",
      // subtitle: "Discover local traditions",
      image: "/Assets/transform/Picture7.png"
    },
    {
      id: 5,
      title: "HEALING ENERGY",
      // subtitle: "Savor exquisite flavors",
      image: "/Assets/transform/Picture2.png"
    },
    {
      id: 6,
      title: "ELEMENT MEDITATION",
      // subtitle: "Find your inner peace",
      image: "/Assets/transform/Picture4.png"
    }
  ];

  return (
    <section className="py-16 bg-[#EBEBEB]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
           Inspiring Personal Transformation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer programs that will support you in your search for living a happier, healthier and fulfilled life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden text-center rounded-2xl shadow-lg group cursor-pointer h-64"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Default Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              
              {/* Hover Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-[#044D57]/80"
              ></motion.div>
              
              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="text-white"
                >
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg opacity-90 group-hover:opacity-100 transition-opacity">
                    {item.subtitle}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}