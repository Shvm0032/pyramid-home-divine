"use client";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Slider from "react-slick";
import { FaCalendarAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import bg from "../../../public/Assets/booking/bookingbg.jpg";
// import room1 from '@/public/Assets/diluxe room/IMG-20250610-WA0013.webp'
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { FiLoader } from "react-icons/fi";


const BookingSection = () => {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    guests: "",
    date: new Date(),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      phone: formData.phone,
      email: formData.email,
      city: formData.city,
      guests: formData.guests,
      date: formData.date.toLocaleDateString(),
    };

    emailjs
      .send(
        "service_faneb59",
        "template_os39gac",
        templateParams,
        "N0_AQXkKVKoRYskgO" // 
      )
      .then((response) => {
        toast.success("Booking Form submit successfully!");
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Something went wrong. Please try again.");

      });
  };

  // Custom arrow components
  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        className="absolute  top-1/2 right-4 z-10 transform -translate-y-1/2 cursor-pointer bg-teal-700 text-white p-2 rounded-full hover:bg-teal-800"
        onClick={onClick}
      >
        <FaArrowRight size={16} />
      </div>
    );
  };

  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div
        className="absolute top-1/2 left-4 z-10 transform -translate-y-1/2 cursor-pointer bg-teal-700 text-white p-2 rounded-full hover:bg-teal-800"
        onClick={onClick}
      >
        <FaArrowLeft size={16} />
      </div>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const sliderData = [
    {
      id: 1,
      title: "Deluxe Room",
      desc: "Our Deluxe Room offers a cozy double bed and is thoughtfully designed for comfort and simplicity. Covering 196 sq. ft., the room opens up to refreshing natural views, creating a peaceful and rejuvenating atmosphere—ideal for couples or solo travelers seeking calm and clarity.",
      image: "/Assets/diluxe room/IMG-20250610-WA0020 (1).webp",
    },
    {
      id: 2,
      title: "Kalpavriksha Kaksh (The Tree House)​",
      desc: "An elevated and uniquely crafted space near the spa and pool. Offers a close-to-nature experience without compromising on modern comforts.",
      image: "/Assets/1.webp.bv.webp",
    },
    {
      id: 3,
      title: "Executive rooms",
      desc: "Experience comfort and convenience in our spacious Executive Room, designed with a cozy double bed ideal for two adults. The room features a well-planned layout with a separate kitchen counter—perfect for light cooking or extended stays. A calm, clean space infused with positive energy for a peaceful retreat.",
      image: "/Assets/executive room/2.webp",
    },
  ];

  return (
    <section
      id="booking-form"
      style={{
        backgroundImage: `url('${bg.src}')`,
      }}
      className="w-full md:px-4 md:py-10 "
    >
      <h1 className="flex font-bold text-3xl md:ml-20 mt-8 md:mt-0 ml-6 ">Booking Form</h1>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 items-start  p-6 rounded-xl ">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-2/3 bg-[#EBEBEB] p-6 rounded-lg shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div>
            <label className="text-sm font-semibold">First Name*</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Last Name*</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Phone No.*</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Email*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Number of Guests*</label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3+ Guests</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold">
              Date of Visit/Event*
            </label>
            <div className="flex items-center border rounded p-2">
              <FaCalendarAlt className="text-gray-500 mr-2" />
              <DatePicker
                selected={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                className="w-full outline-none"
              />
            </div>
          </div>
          <div className="md:col-span-2 text-center mt-2">
            <button
              type="submit"
              className="bg-teal-700 flex items-center mx-auto justify-center gap-2 text-white px-6 py-2 rounded hover:bg-black hover:scale-[0.9] transition-transform"
            >{loading ? (
              <>
                LOADING{" "}
                <FiLoader className="text-[white] animate-spin" />
              </>
            ) : (
              <>BOOK NOW</>
            )}

            </button>
          </div>
        </form>

        <div className="w-full lg:w-1/3 relative overflow-hidden bg-white pb-4 rounded-lg shadow-lg">
          <Slider {...settings}>
            {sliderData.map((item, index) => (
              <div key={index} className="px-2">
                <Image
                  height={100}
                  width={100}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[230px] object-cover rounded"
                />
                <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
                <p className="mt-3 text-gray-600 line-clamp-2">{item.desc}</p>
                <button className="mt-5 bg-teal-700 text-white px-5 py-2 rounded hover:bg-teal-800">
                  Read More
                </button>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
