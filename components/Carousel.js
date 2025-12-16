"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Carousel() {
  const router = useRouter();
  const sliderRef = useRef(null);

  const experiences = [
    {
      id: 1,
      title: "The Manidweepam Pyramid-Dhyan(Meditation Centre)",
      description:
        "The Meditation Centre attracts you with its spectacular shape and also because of the way it has been conceptualized and built. This is the main centre of energy. Divided into two levels – the top part of the Pyramid is for meditation.",
      image: "/Assets/meditation.webp",
      buttonherf: "/resort-facilities",
    },
    {
      id: 2,
      title: "Annapurna Prasadam(The Restaurant)",
      description:
        "The restaurant serves fresh vegetarian food as practiced and promoted by the resort. The menu here is prepared in consultation with the in-house Ayurvedic doctors.",
      image: "/Assets/restro.webp",
      buttonherf: "/resort-facilities",
    },
    {
      id: 3,
      title: "Sadbhavana Sangoshthi Kaksh(Conference Hall)",
      description:
        "Like all buildings, the Conference Hall is a twin Pyramid building known as the “The Harmony Pyramid” with the capacity to accommodate 300 people.",
      image: "/Assets/conference.webp",
      buttonherf: "/resort-facilities",
    },
    {
      id: 4,
      title: "Yoga and Meditation",
      description:
        "There are regular classes on yoga, meditation, Pyra Vastu, Cosmic energy and past life regression by experts from around the world.",
      image: "/Assets/101.webp",
      buttonherf: "/resort-facilities",
    },
    {
      id: 5,
      title: "Agni Kund",
      description:
        "Built in the traditional style under a pyramid roof the Agni/Havan Kund is where puja and rituals are held.",
      image: "/Assets/agni.webp",
      buttonherf: "/resort-facilities",
    },
    {
      id: 6,
      title: "Kanchanstrva Divya Kund(Health Centre)",
      description:
        "The Divya Kund or the Swimming Pool reflects the essence of health, naturopathy and pyramid energy.",
      image: "/Assets/pool.webp",
      buttonherf: "/resort-facilities",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const handleNext = () => sliderRef.current?.slickNext();
  const handlePrev = () => sliderRef.current?.slickPrev();

  return (
    <section className="w-full py-16 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Facilities Provided</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer many facilities that will create your stay happier, healthier and enjoyable.
          </p>
        </motion.div>

        <div className="relative pb-5">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <ChevronLeft className="w-5 h-5 text-black" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <ChevronRight className="w-5 h-5 text-black" />
          </button>

          {/* Slider */}
          <Slider ref={sliderRef} {...settings}>
            {experiences.map((item) => (
              <div key={item.id} className="mb-5 px-3">
                <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={500}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold mb-2 line-clamp-2 h-12">{item.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {item.description}
                    </p>
                    <button
                      className="mt-auto bg-[#044D57] hover:bg-black text-white py-2 rounded-full w-full font-semibold transition-all duration-300"
                      onClick={() => router.push(item.buttonherf)}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
