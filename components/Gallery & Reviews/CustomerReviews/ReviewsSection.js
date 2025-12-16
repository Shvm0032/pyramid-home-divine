"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { MessageCircle, Star, StarHalf, StarOff } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import BgImage from "/public/Assets/bg.jpg";
import User1 from "/public/Assets/team_avatar_1.png";
import User2 from "/public/Assets/team_avatar_2.png";
import User3 from "/public/Assets/team_avatar_3.png";

const testimonials = [
  {
    comment:
      "This experience transformed my outlook on wellness. Truly grateful.",
    name: "Priya Sharma",
    designation: "Yoga Enthusiast",
    image: User1,
    rating: 5,
  },
  {
    comment: "The peaceful atmosphere and guidance were unmatched.",
    name: "Rahul Mehta",
    designation: "Corporate Trainer",
    image: User2,
    rating: 4,
  },
  {
    comment: "A rejuvenating retreat that healed both mind and body.",
    name: "Anjali Verma",
    designation: "Spiritual Coach",
    image: User3,
    rating: 4.5,
  },
   {
    comment: "A rejuvenating retreat that healed both mind and body.",
    name: "Anjali Verma",
    designation: "Spiritual Coach",
    image: User3,
    rating: 4.5,
  },
];

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  const stars = [];

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Star
        key={`star-full-${i}`}
        className="text-yellow-500 w-5 h-5"
        fill="currentColor"
      />
    );
  }

  if (hasHalf) {
    stars.push(
      <StarHalf
        key="star-half"
        className="text-yellow-500 w-5 h-5"
        fill="currentColor"
      />
    );
  }

  while (stars.length < 5) {
    stars.push(
      <StarOff
        key={`star-empty-${stars.length}`}
        className="text-gray-300 w-5 h-5"
      />
    );
  }

  return <div className="flex justify-center mb-3">{stars}</div>;
};

const ReviewsSection = () => {
  return (
    <section className="relative w-full py-20">
      {/* Background Image Repeat */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${BgImage.src})`,
          backgroundRepeat: "repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      ></div>
      {/* <div className="absolute inset-0 bg-black/60 z-0" /> */}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl text-[#044D57] md:text-4xl font-bold mb-3">
            What Our Guests Say
          </h2>
          <p className="text-md md:text-lg text-[#4B5563] max-w-3xl font-semibold mx-auto">
            Hear from those who found peace, healing, and transformation at
            Pyramid Home Divine.
          </p>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          loop={true}
          autoplay={{ delay: 3000 }}
          navigation={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white border border-[#044D57] rounded-xl p-6 relative shadow-xl hover:shadow-2xl transition-shadow duration-300 text-center flex flex-col items-center h-full">
                {/* Top Strip with Icon */}
                <div className="absolute top-0 right-0 bg-[#F6C24A] text-white px-3 py-2 rounded-bl-lg rounded-tr-lg">
                  <MessageCircle size={20} />
                </div>

                {/* Comment */}
                <p className="text-gray-700 italic mb-6 mt-6">“{t.comment}”</p>

                {/* Stars */}
                {renderStars(t.rating)}

                {/* User Image */}
                <div className="w-20 h-20 rounded-full overflow-hidden mb-3">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>

                {/* Name & Designation */}
                <h3 className="text-lg  font-semibold">{t.name}</h3>
                <p className="text-sm font-semibold text-[#044D57]">{t.designation}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Arrow Style */}
        <style jsx global>{`
          .swiper-button-next,
          .swiper-button-prev {
            background-color: #044d57;
            color: white;
            padding: 12px;
            border-radius: 9999px;
            width: 40px;
            height: 40px;
          }

          .swiper-button-next::after,
          .swiper-button-prev::after {
            font-size: 16px;
            font-weight: bold;
          }
        `}</style>
      </div>
    </section>
  );
};

export default ReviewsSection;
