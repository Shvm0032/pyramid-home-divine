import { FaEnvelope, FaPhoneAlt, FaLocationArrow } from "react-icons/fa";
import React, { useState } from "react";
import img from "../../../public/Assets/contact/1-2.webp";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { FiLoader } from "react-icons/fi";

const ContactForm = () => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      full_name: formData.fullName,
      email: formData.email,
      message: formData.message,
    };

    emailjs
      .send(
        "service_faneb59",
        "template_rczkcfg",
        templateParams,
        "N0_AQXkKVKoRYskgO" 
      )
      .then((response) => {
        toast.success("Contact Form submit successfully!");
         setFormData({ fullName: "", email: "", message: "" });
        setLoading(false);
      })
      .catch((err) => {
        toast.error("Something went wrong. Please try again.");
      });
  };

  return (
    <>
      <div style={{ backgroundImage: "url('/Assets/roomamenities22.jpg')" }}>
        <div className=" bg-black bg-opacity-10 pt-20 ">
          {/* //////////////////// Contact Details Section //////////////////// */}
          <section className="container-section max-w-6xl mx-auto bg-content bg-center relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8  px-4">
              {/* Card Component */}
              {[
                {
                  icon: (
                    <FaLocationArrow size={36} className="text-[#044D57]" />
                  ),
                  text: "Central Hope Town. Near Hope Town School Raja Wala Road, Selaqui, Dehradun",
                },
                {
                  icon: <FaPhoneAlt size={36} className="text-[#044D57]" />,
                  text: "+919760024212, +919760024214",
                },
                {
                  icon: <FaEnvelope size={36} className="text-[#044D57]" />,
                  text: "booking.pyramidresort@gmail.com",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white px-6 py-4 rounded-lg shadow-md w-full  border border-[#044D57] hover:shadow-xl transition-all duration-300 flex flex-col justify-center items-center text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-3 h-full">
                    {item.icon}
                    <p className="text-gray-600 font-bold text-md  leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* //////////////////// Contact Form Section //////////////////// */}

          <div className="flex flex-col md:flex-row container-section max-w-5xl  mx-auto mt-20 mb-10  rounded-lg shadow-lg overflow-hidden  ">
            {/* Left: Form */}
            <div className="bg-[#D5D5D5] w-full md:w-1/2 p-6 rounded-lg border border-[#044D57]">
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                     name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                   name="message"
                    maxLength={180}
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                  
                    className="w-full border rounded px-3 py-2 resize-none outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <div className="text-right text-sm text-gray-500">
                    {message.length}/180
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-teal-800 flex items-center mx-auto justify-center gap-2 text-white px-6 py-2 rounded hover:bg-black hover:scale-[0.9] hover:transition-transform"
                >
                  {loading ? (
                    <>
                      LOADING <FiLoader className="text-[white] animate-spin" />
                    </>
                  ) : (
                    <>Submit</>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Background + Text */}
            <div
              className="relative w-full rounded-lg md:w-1/2 bg-cover bg-center text-black flex flex-col justify-center p-6 overflow-hidden"
              style={{
                backgroundImage: `url(${img.src})`,
              }}
            >
              {/* Overlay layer */}
              <div className="absolute inset-0 bg-black/50 z-0 rounded-2xl" />

              {/* Content layer */}
              <div className="relative z-10">
                <h2 className="text-3xl font-serif font-bold mb-7 text-white">
                  Pyramid Home Divine
                </h2>
                <h3 className="text-3xl font-bold text-center mb-3 text-white">
                  We'd Love to Hear From You
                </h3>
                <p className="text-lg text-center font-[600] leading-relaxed text-white">
                  Have a question, feedback, or need assistance? Just fill out
                  the form and our team will get back to you as soon as
                  possible. We value every message and strive to provide the
                  best support and guidance to help you with your query. Whether
                  you're looking for more information, want to collaborate, or
                  just want to say hello — we're here and ready to connect.
                </p>
              </div>
            </div>
          </div>

          {/* ///////////////////// Map Section //////////////////// */}

          <iframe
            className="md:mt-20"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.7843505637697!2d77.86880877430116!3d30.357078103692952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f2bac2171b38b%3A0xfa9a534c8e6ed987!2sPYRAMID%20HOME%20DIVINE!5e0!3m2!1sen!2sin!4v1753095319124!5m2!1sen!2sin"
            width="100%"
            height="450"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
