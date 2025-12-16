"use client";
import { motion } from "framer-motion";
import { Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";
import Image from "next/image";
import Logo from "../public/Assets/logo-white.png";
import Link from "next/link";
import { useRef, useState } from "react";
import { toast } from "react-toastify";

import { FiLoader } from "react-icons/fi";

export default function Footer() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState();
  const sendEmail=(e)=>{
 e.preventDefault();
setEmail("")
toast.success("Subscribe Successfully");
  }
  return (
    <footer className="bg-[#044D57] text-white w-full">
      {/* Main Section */}
      <div className="w-full py-10">
        <div className="w-full pl-5 md:pl-12 mx-auto px-4">
          {/* Top Row: Logo + Any Questions */}
          <div className="flex flex-col md:flex-row justify-start items-start md:space-x-16 mb-12 w-full">
            <Link href="/" className="mb-6 md:mb-0 block">
              <Image
                src={Logo}
                alt="Pyramid Resort Logo"
                width={180}
                height={80}
                className="object-contain"
              />
            </Link>

            <div className="h-full w-px bg-white/20 hidden md:block"></div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <h2 className="text-3xl font-bold mb-4 mt-4">Any Questions?</h2>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <Link href="tel:+919760024212">
                    <span>+919760024212, +919760024214</span>
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <Link href="mailto:booking.pyramidresort@gmail.com">
                    <span>booking.pyramidresort@gmail.com</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ✅ Divider line under logo + any question */}
          <div className="h-px bg-white/20 w-full mb-5"></div>

          {/* Bottom Grid */}
          <div className="grid md:grid-cols-3 gap-8 w-full">
            {/* CONNECT WITH US */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-xl font-semibold mb-4">CONNECT WITH US</h3>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/pyramidhomedivinedehradun?igsh=MTFkbHU2djc2cTJ3ZQ==" target="_blank" className="bg-[#CD0693] p-2 rounded-full ">
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://www.facebook.com/pyramiddivines" target="_blank"
                  className="bg-[#2079D1] p-2 rounded-full "
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a href="https://youtube.com/@pyramidhomedivineresort?si=NvJkUrVRdZPeP2hY" target="_blank" className="bg-[#D1211E] p-2 rounded-full ">
                  <Youtube className="w-5 h-5 text-white" />
                </a>
              </div>
            </motion.div>

            {/* USEFUL LINKS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-4">USEFUL LINKS</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#F3C70A] font-bold">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-[#F3C70A] font-bold">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/booking/#booking-form" className="hover:text-[#F3C70A] font-bold">
                    Booking
                  </Link>
                </li>
              </ul>
            </motion.div>

            {/* STAY UPDATED + FORM */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-4">
                STAY UPDATED WITH US
              </h3>
              <form
                onSubmit={sendEmail}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <input
                  type="email"
                 onChange={(e)=>setEmail(e.target.value)}
                 value={email}
                  required
                  placeholder="Enter your email"
                  className="px-4 py-2 rounded-md w-full sm:w-auto text-black"
                />
                <button
                  type="submit"
                  className="bg-[#F3C70A] flex items-center justify-center gap-2 text-white font-bold px-6 py-2 rounded-md transform transition-all duration-300 ease-in-out hover:bg-black hover:text-white hover:scale-95"
                >
                  {loading ? (
                    <>
                      LOADING{" "}
                      <FiLoader className="text-[white] animate-spin" />
                    </>
                  ) : (
                    <>SUBSCRIBE</>
                  )}
                </button>
                
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full bg-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-md font-semibold text-black">
              © {new Date().getFullYear()}. All rights reserved. | Powered by
              <a href="https://rankmantra.com/">
                {" "}
                <span className="text-red-600 ">Rank</span>
                <span className="text-black ">mantra</span>
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
