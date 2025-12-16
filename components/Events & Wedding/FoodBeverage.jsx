import { useState } from 'react';

const FoodBeverage = () => {
     const facilities = [
    {
      title: "Multi-cuisine catering",
      image: "../../Assets/Multi-cuisine-catering.webp",
      description: "Exceptional multi-cuisine catering for unforgettable dining experiences at events."
    },
    {
      title: "Live counters, themed buffets",
      image: "../../Assets/live-counters.webp",
      description: "Experience live cooking stations with exciting, customized themed buffets."
    },
    {
      title: "Custom wedding menus",
      image: "../../Assets/menus.webp",
      description: "Personalized wedding menus tailored to your taste and tradition."
    }
  ];
  return (
    <>
    <section className="py-16 px-4 md:px-8 bg-[#EBEBEB]">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Food & Beverage Options
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
           Delightful Food & Beverage Experiences
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-[350px] border-2 border-transparent hover:border-[#044D57] transition-all duration-300"
            >
              {/* Image with Zoom Effect */}
              <div className="h-48 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {facility.title}
                </h3>
                
                <p className="text-gray-600 line-clamp-5">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    </>
  )
}

export default FoodBeverage