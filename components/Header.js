"use client";
import { useState, useEffect } from "react";
import { Phone, Mail, Menu, X, ChevronDown, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Logo2 from "../public/Assets/logo-black.png";
import Logo1 from "@/public/Assets/logo-white.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(null);
  const [nestedSubmenuOpen, setNestedSubmenuOpen] = useState(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsScrolled(offset > 70);
      setShowScrollButton(offset > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMobileSubmenu = (itemName) => {
    setMobileSubmenuOpen(mobileSubmenuOpen === itemName ? null : itemName);
    setNestedSubmenuOpen(null);
  };

  const toggleNestedSubmenu = (subItemName) => {
    setNestedSubmenuOpen(
      nestedSubmenuOpen === subItemName ? null : subItemName
    );
  };

  const navItems = [
    { name: "HOME", href: "/" },
    {
      name: "ABOUT",
      href: "#",
      submenu: [
        { name: "ABOUT US", href: "/about" },
        { name: "KNOW THE FOUNDERS", href: "/about#ourfounder" },
      ],
    },
    {
      name: "STAY",
      href: "#",
      submenu: [
        {
          name: "ACCOMMODATION",
          href: "#",
          submenu: [
            { name: "ROOM TYPE", href: "/room-type" },
            { name: "ROOM AMENITIES", href: "/room-type#room-amenties" },
          ],
        },
      ],
    },
    {
      name: "EXPERIENCES",
      href: "#",
      submenu: [
        { name: "ACTIVITIES & EXPERIENCE", href: "/activities-experiences" },
        { name: "RESORT FACILITIES", href: "/resort-facilities" },
        { name: "EVENTS & WEDDINGS", href: "/events-weddings" },
        { name: "BLOG", href: "/blogs" },
      ],
    },
    {
      name: "GALLERY & REVIEWS",
      href: "#",
      submenu: [
        { name: "PHOTO GALLERY", href: "/photo-gallery" },
        { name: "CUSTOMER REVIEWS", href: "/customer-reviews" },
      ],
    },
    {
      name: "CONTACT & BOOKINGS",
      href: "#",
      submenu: [
        { name: "CONTACT & LOCATION", href: "/contact-location" },
        { name: "BOOKING", href: "/booking/#booking-form" },
      ],
    },
  ];

  const renderSubmenu = (submenu, level = 1) => (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`absolute top-full ${
        level === 1 ? "left-0" : "left-full"
      } mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-${
        10 + level
      }`}
    >
      {submenu.map((subItem) => (
        <div key={subItem.name} className="relative group">
          <Link
            href={subItem.href}
            className="block px-4 py-2 text-gray-700 hover:bg-emerald-50 hover:text-[#044D57] transition-colors"
          >
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold">{subItem.name}</span>
              {subItem.submenu && <ChevronDown className="w-4 h-4" />}
            </div>
          </Link>
          {subItem.submenu && (
            <div className="absolute top-0 left-full ml-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              {renderSubmenu(subItem.submenu, level + 1)}
            </div>
          )}
        </div>
      ))}
    </motion.div>
  );

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#044D57] border-b border-[#ffffff3a] h-[70px] text-white py-4 px-4 lg:block hidden absolute top-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <a href="tel:+919760024214" className="text-sm text-white">
                +919760024212, +919760024214
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <a
                href="mailto:booking.pyramidresort@gmail.com"
                className="text-sm text-white"
              >
                booking.pyramidresort@gmail.com
              </a>
            </div>
          </div>
          <button
            className="bg-[#F3C70A] text-white px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ease-out transform hover:scale-95 hover:bg-black"
            onClick={() => router.push("/booking/#booking-form")}
          >
            BOOK NOW
          </button>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{
          backgroundColor: "rgba(0,0,0,0)",
          backdropFilter: "blur(0px)",
          boxShadow: "none",
        }}
        animate={{
          backgroundColor: isScrolled
            ? "rgba(255,255,255,0.95)"
            : "rgba(0,0,0,0)",
          backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
          boxShadow: isScrolled ? "0 2px 5px rgba(0,0,0,0.1)" : "none",
        }}
        transition={{ duration: 0.3 }}
        className=
        {`w-full py-1 px-4 ${isScrolled ? 'sticky' : 'absolute' }  ${isScrolled ? 'top-[0px]' : 'md:top-[70px]' }   z-50`}
      >
        <div className="w-full mx-auto flex justify-between items-center">
          <Link href="/">
            <motion.div
              animate={{
                height: isScrolled ? 70 : 80,
              }}
              transition={{ duration: 0.3 }}
              className="relative w-[120px] overflow-hidden"
            > {isScrolled ? 
               <Image
                src={Logo2}
                alt="Logo"
                width={120}
                height={80}
                className="object-contain w-full h-full"
              /> 
              : 
               <Image
                src={Logo1}
                alt="Logo"
                width={120}
                height={80}
                className="object-contain w-full h-full"
              /> }
             
            </motion.div>
          </Link>

          <button
            className="lg:hidden bg-[#F3C70A] text-white px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ease-out transform hover:scale-95 hover:bg-black"
            onClick={() => router.push("/booking/#booking-form")}
          >
            BOOK NOW
          </button>

          <nav className="hidden lg:flex items-center justify-center flex-1">
            <div className="flex space-x-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-1 font-medium transition-colors duration-300 hover:text-[#F3C813] ${
                      isScrolled ? "text-gray-900" : "text-white"
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.submenu && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  <AnimatePresence>
                    {item.submenu &&
                      activeDropdown === item.name &&
                      renderSubmenu(item.submenu)}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-gray-900" : "text-white"
            }`}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
              />

              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.3 }}
                className="lg:hidden fixed top-0 left-0 h-screen w-4/5 max-w-sm bg-white z-50 shadow-lg overflow-y-auto"
              >
                <div className="flex justify-between items-center p-4 border-b border-gray-100">
                  <Image src={Logo2} alt="Logo" width={100} height={50} />
                  <X
                    className="w-6 h-6 text-gray-800 cursor-pointer"
                    onClick={() => setIsMenuOpen(false)}
                  />
                </div>

                <nav className="p-4">
                  {navItems.map((item) => (
                    <div
                      key={item.name}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex justify-between items-center">
                        <Link
                          href={item.href}
                          className="block px-4 py-3 text-gray-700 hover:text-[#044D57] transition-colors w-full"
                        >
                          {item.name}
                        </Link>
                        {item.submenu && (
                          <button
                            onClick={() => toggleMobileSubmenu(item.name)}
                            className="p-4"
                          >
                            <ChevronDown
                              className={`w-5 h-5 transition-transform ${
                                mobileSubmenuOpen === item.name
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {item.submenu && mobileSubmenuOpen === item.name && (
                        <div className="bg-gray-50 pl-6">
                          {item.submenu.map((subItem) => (
                            <div key={subItem.name}>
                              <div className="flex justify-between items-center">
                                <Link
                                  href={subItem.href}
                                  onClick={(e) => {
                                    if (subItem.submenu) {
                                      e.preventDefault();
                                      toggleNestedSubmenu(subItem.name);
                                    }
                                    setIsMenuOpen(false);
                                  }}
                                  className="block px-4 py-2 text-sm font-bold text-gray-600 hover:text-[#044D57] transition-colors w-full"
                                >
                                  {subItem.name}
                                </Link>
                                {subItem.submenu && (
                                  <button
                                    onClick={() =>
                                      toggleNestedSubmenu(subItem.name)
                                    }
                                    className="p-2"
                                  >
                                    <ChevronDown
                                      className={`w-4 h-4 transition-transform ${
                                        nestedSubmenuOpen === subItem.name
                                          ? "rotate-180"
                                          : ""
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {subItem.submenu &&
                                nestedSubmenuOpen === subItem.name && (
                                  <div className="bg-gray-100 pl-6">
                                    {subItem.submenu.map((subSubItem) => (
                                      <Link
                                        key={subSubItem.name}
                                        href={subSubItem.href}
                                        onClick={(e) => {
                                          setIsMenuOpen(false);
                                        }}
                                        className="block px-4 py-2 text-xs font-bold text-gray-600 hover:text-[#044D57] transition-colors"
                                      >
                                        {subSubItem.name}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-[#F3C70A] shadow-lg flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
