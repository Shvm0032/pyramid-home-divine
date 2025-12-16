 import { useState } from 'react';

const EventsCards = () => {
     const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };
   const facilities = [
    {
      title: "Destination Wedding",
      image: "../../Assets/event/IMG-20250610-WA0029.webp",
      shortText: "Say “I do” in the heart of nature, where love meets serenity.",
      fullText: "Say “I do” in the heart of nature, where love meets serenity. Our resort offers a magical backdrop for your dream destination wedding — from lush gardens to serene pavilions and majestic views. With expert planning, bespoke décor, and exceptional hospitality, we turn your big day into a truly unforgettable experience. Begin your forever in a place where every detail is crafted with love."
    },
    {
      title: "Private Parties & Celebrations",
      image: "../../Assets/event/IMG-20250610-WA0030.webp",
      shortText: "Celebrate life’s special moments in a setting as extraordinary as your occasion.",
      fullText: "Celebrate life’s special moments in a setting as extraordinary as your occasion. From intimate birthday gatherings to grand anniversary parties, our resort offers stunning indoor and outdoor venues, personalized décor, and curated menus to make every celebration truly unforgettable. Let nature’s charm and our hospitality set the perfect backdrop for memories that last a lifetime."
    },
    {
      title: "Event Venues at a Glance",
      image: "../../Assets/event/IMG-20250610-WA0027.webp",
      shortText: "Discover our thoughtfully designed event venues that blend nature, elegance, and functionality.",
      fullText: "Discover our thoughtfully designed event venues that blend nature, elegance, and functionality. Whether you're planning a destination wedding, corporate retreat, wellness workshop, or private celebration, our serene spaces and world-class amenities provide the perfect setting. Surrounded by lush landscapes and tranquil vibes, each venue is tailored to create unforgettable experiences, just the way you imagine."
    }
  ];
  return (
    <>
    
    <section className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading and Description */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
            SPIRITUAL WELLNESS FACILITIES
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
           Our resort offers the perfect setting for weddings, private parties, and special events — all tailored to your vision.
          </p>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full relative"
            >
              {/* Sliding Border Effect */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-full bg-[#044D57] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </div>

              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-[#044D57] transition-colors duration-300">
                  {facility.title}
                </h3>
                
                <div className="flex-grow">
                  <p className={`text-gray-600 mb-4 ${expandedCard === index ? 'block' : 'line-clamp-3'}`}>
                    {expandedCard === index ? facility.fullText : facility.shortText}
                  </p>
                </div>

                <button
                  onClick={() => toggleExpand(index)}
                  className="mt-auto text-[#044D57] font-medium hover:underline self-start"
                >
                  {expandedCard === index ? 'Read Less' : 'Read More'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default EventsCards