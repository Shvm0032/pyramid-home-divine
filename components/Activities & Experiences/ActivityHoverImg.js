import { ArrowUp } from "lucide-react";

const ActivityHoverImg = () => {
  const items = [
    {
      title: "Billiards",
      image: "../../Assets/billards.jpg",
      disc: "Enjoy casual yet exciting billiards sessions – perfect for relaxing indoors and bonding with fellow guests.",
    },
    {
      title: "Meditation Sessions",
      image: "../../Assets/meditation.webp",
      disc: "Experience calm through guided meditation, set in peaceful surroundings that help clear your mind and ease stress.",
    },
    {
      title: "Entertainment & Relaxation",
      image: "../../Assets/17.webp",
      disc: "Rejuvenate your senses with handpicked experiences designed to help you unwind and enjoy every moment of your stay.",
    },
  ];

  return (
    <section className="w-full px-6 py-12 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Recreational Activities</h2>
        <p className="text-gray-600 mb-10">
          Enjoy engaging activities such as billiards and meditation sessions,
          curated for both entertainment and relaxation.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-64"
            >
              {/* Image */}
              <div className="h-64">
 <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
              />

              </div>
             

              {/* Smooth Moving Arrow Circle */}

              {/* Overlay Content */}
              <div className="absolute inset-0 top-[60%] group-hover:bg-black group-hover:bg-opacity-50 flex h-full flex-col items-center justify-center  group-hover:opacity-100  p-6 group-hover:top-0  transform transition-all duration-1000">
              
                  <ArrowUp
                    className="text-white font-semibold  border-[2px] rounded-full h-10 w-10 p-2 mb-8"
                    size={20}
                  />
               
                <div className="transform  group-hover:translate-y-0 transition-all duration-1000 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
                  <p className="text-white text-lg font-semibold mb-2">
                    {item.title}
                  </p>
                  <p className="text-white text-sm opacity-90 text-center">
                    {item.disc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivityHoverImg;
