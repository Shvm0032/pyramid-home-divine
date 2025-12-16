 "use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import img from "../../public/Assets/diluxe room/IMG-20250610-WA0013.webp"
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

const DeluxeDetails = () => {
  const router =useRouter();
  const [roomDetails, setRoomDetails] = useState(null);
      const [mainImage, setMainImage] = useState(0);
  
const { slug } = useParams();




  const RoomData = [
    {
      id:"deluxe-room",
       heading : "A Glimpse Into Your Stay",
      disc : "Explore the stunning interiors and premium amenities of our deluxe rooms through high-quality images.",
    title: "Deluxe Room",
    description: "Our Deluxe Room offers a cozy double bed and is thoughtfully designed for comfort and simplicity. Covering 196 sq. ft., the room opens up to refreshing natural views, creating a peaceful and rejuvenating atmosphere—ideal for couples or solo travelers seeking calm and clarity.",
    price: "₹8,500/night",
    size: "196 sq. ft. For 2 Adults",
    amenities: ["King size bed", "Private balcony", "Pyramid meditation space"],
    images: [
      "../../Assets/diluxe room/IMG-20250610-WA0020 (1).webp",
      "../../Assets/diluxe room/IMG-20250610-WA0014.webp",
      "../../Assets/diluxe room/IMG-20250610-WA0019.webp",
      // "../../Assets/diluxe room/IMG-20250610-WA0013.webp",
    ]
  },
  {
      id:"kalpavriksha-kaksh-the-tree-house",
      heading : "A Glimpse Into Your Stay",
      disc : "Explore the stunning interiors and premium amenities of our deluxe rooms through high-quality images.",
    title: "Kalpavriksha Kaksh (The Tree House)​",
    description: "An elevated and uniquely crafted space near the spa and pool. Offers a close-to-nature experience without compromising on modern comforts.",
    price: "₹8,500/night",
    size: "280 sq. ft. Suitable for 2 Adults",
    amenities: ["King size bed", "Private balcony", "Pyramid meditation space"],
    images: [
      "../../Assets/1.webp.bv.webp",
      "../../Assets/1.webp.bv.webp",
      "../../Assets/1.webp.bv.webp",
      // "../../Assets/diluxe room/IMG-20250610-WA0013.webp",
    ]
  },
  {
      id:"executive-room",
       heading : "A Glimpse Into Your Stay",
      disc : "Explore the stunning interiors and premium amenities of our deluxe rooms through high-quality images.",
    title: "Executive room",
    description: "Experience comfort and convenience in our spacious Executive Room, designed with a cozy double bed ideal for two adults. The room features a well-planned layout with a separate kitchen counter—perfect for light cooking or extended stays. A calm, clean space infused with positive energy for a peaceful retreat.",
    price: "₹8,500/night",
    size: "294 sq. ft. For 2 Adults",
    amenities: ["King size bed", "Private balcony", "Pyramid meditation space"],
    images: [
      "../../Assets/executive room/1 (1).webp",
      "../../Assets/executive room/2.webp",
      "../../Assets/executive room/3.webp",
      // "../../Assets/diluxe room/IMG-20250610-WA0013.webp",
    ]
  },

  ]


  useEffect(() => {
  if (!slug) return;

  const matchedRoom = RoomData.find((item) => item.id.toString() === slug);
  if (matchedRoom) {
    setRoomDetails(matchedRoom);
  }
}, [slug]);

  return (
   <>

    <section className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
      
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
           {roomDetails?.heading}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {roomDetails?.disc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              key={mainImage}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={roomDetails?.images[mainImage]}
                alt={`Room view ${mainImage + 1}`}
                className="w-full h-60 md:h-80 object-cover cursor-pointer"
              />
            </motion.div>

            <div className="grid grid-cols-3 gap-4">
              {roomDetails?.images.map((img, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`rounded-lg overflow-hidden shadow-md cursor-pointer ${mainImage === index ? 'ring-2 ring-[#044D57]' : ''}`}
                  onClick={() => setMainImage(index)}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-24 md:h-28 object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              {roomDetails?.title}
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {roomDetails?.description}
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 w-24">Price:</span>
                <span className="text-[#044D57] font-medium">{roomDetails?.price}</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold text-gray-700 w-24">Size:</span>
                <span className=" text-[#044D57]">{roomDetails?.size}</span>
              </div>
            
            </div>

            <motion.button
              whileHover={{ scale: 0.95 }}
              whileTap={{ scale: 0.9 }}
              className="self-start bg-[#044D57] text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-[#03333a] transition-colors"
           onClick={()=>router.push('/booking/#booking-form')} >
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </section>

   </>
  )
}

export default DeluxeDetails