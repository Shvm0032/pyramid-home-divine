
"use client";
import ContactBanner from "/components/Contact & Booking/Contact & Location/ContactBanner";
import ContactForm from "../../components/Contact & Booking/Contact & Location/ContactForm"


export default function page() {
  return (
    <div className="min-h-screen bg-white">
     <ContactBanner/>
     <ContactForm/>
    </div>
  )
};