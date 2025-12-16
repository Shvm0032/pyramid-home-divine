import { useState } from 'react';

const ResortFacilityList = () => {
  const facilities = [
    // Original 5 facilities (image left, text right)
    {
      title: "The Manidweepam Pyramid-Dhyan (Meditation Centre)",
      image: "/Assets/8.webp",
      shortText: "The Meditation Centre attracts you with its spectacular shape and also because of the way it has been conceptualized and built. This is the main centre of energy. Divided into two levels – the top part of the Pyramid is for meditation.",
      fullText: [
        "The Meditation Centre attracts you with its spectacular shape and also because of the way it has been conceptualized and built. This is the main centre of energy. Divided into two levels – the top part of the Pyramid is for meditation. A spray of colorful cushions, mats, and streaming sun rays during the day entices you to meditate for a calmer mind here. You are immediately distracted from the outside world to delve into a space that is quieter and filled with positivity. Pyramids are known as the divine domes because they are built to receive cosmic energy and transfer to us in manifolds.",
        "The second level – the base of the pyramid houses a large centre table apt for smaller and softer discussion on the subjects promoted by the resort. This area is also filled with books and autobiographies by gurus who have been propagating the theory of Pyramids, Ayurveda, Yoga and meditation among other subjects."
      ],
      imageRight: false
    },
    {
      title: "Annapurna Prasadam(The Restaurant)",
      image: "/Assets/restro.webp",
      shortText: "The restaurant serves fresh vegetarian food as practiced and promoted by the resort. The menu here is prepared in consultation with the in-house Ayurvedic doctors.",
      fullText: [
        "The restaurant serves fresh vegetarian food as practiced and promoted by the resort. The menu here is prepared in consultation with the in-house Ayurvedic doctors. This is done to make sure that every imbalance in the body is taken care of and aligned as food plays a very important role in keeping the body balanced. According to Hindu traditions, food is also served here on low seating.You can have a sumptuous meal either from our a la' carte or buffet here."
      ],
      imageRight: false
    },
    {
      title: "Sadbhavana Sangoshthi Kaksh(Conference Hall)",
      image: "/Assets/conference.webp",
      shortText: "Like all buildings, the Sadbhavana Sangoshthi Kaksh (Conference Hall) is a twin Pyramid building known as the 'The Harmony Pyramid' with the capacity to accommodate 300 people.",
      fullText: [
        "Like all buildings, the Sadbhavana Sangoshthi Kaksh (Conference Hall) is a twin Pyramid building known as the 'The Harmony Pyramid' with the capacity to accommodate 300 people. It has a stage, a private lounge area and audio-visual facilities perfect for conferences. It is ideal for holding corporate, national and international conferences."
      ],
      imageRight: false
    },
    {
      title: "Yoga and Meditation",
      image: "/Assets/101.webp",
      shortText: "Since the resort takes pride in spirituality, health and wellness Yoga is an important part of daily life.",
      fullText: [
        "Since the resort takes pride in spirituality, health and wellness Yoga is an important part of daily life. There are regular classes on yoga, meditation, Pyra Vastu, Cosmic energy and past life regression by experts from around the world. There are also regular workshops conducted for all those who hold a deep interest in these subjects.",
        "Most importantly, the resort has meditations on every full moon day wherein we have guests visiting us for this special occasion from all over the world.The resort has a beautiful Pyra Hydro Therapy channel built around a beautiful statue of Buddha. Walking bare feet on this channel can be beneficial as it has curative properties to heal many different kinds of diseases."
      ],
      imageRight: false
    },
    {
      title: "Agni Kund",
      image: "/Assets/agni.webp",
      shortText: "Built in the traditional style with mud and bricks under a pyramid roof the elevated Agni/Havan Kund is located right behind the temple.",
      fullText: [
        "Built in the traditional style with mud and bricks under a pyramid roof the elevated Agni/Havan Kund is located right behind the temple. This is a pious place where you can hold puja and religious rituals. It is also the perfect vedi for weddings in true Hindu way. The resort is just perfect for Hindu weddings and offers many attractive packages for weddings."
      ],
      imageRight: false
    },

    // New 5 facilities (image right, text left)
    {
      title: "Kanchanstrva Divya Kund(Health Centre)",
      image: "/Assets/pool.webp",
      shortText: "Following the concept of the resort which is founded on spirituality, health, naturopathy and the concept of the pyramid, the bright and colorful Divya Kund or the Swimming Pool can be summed up as the essence of all these elements. The entrance of the pool uses VIBGYOR colored antennas that charges the pool water with cosmic energy.",
      fullText: [
        "Following the concept of the resort which is founded on spirituality, health, naturopathy and the concept of the pyramid, the bright and colorful Divya Kund or the Swimming Pool can be summed up as the essence of all these elements. The entrance of the pool uses VIBGYOR colored antennas that charges the pool water with cosmic energy. It is a perfect place to meditate and be at peace with yourself. The Panchtatva meditation around the divyakund can be particularly beneficial."
      ],
      imageRight: true
    },
    {
      title: "Spa",
      image: "/Assets/17.webp",
      shortText: "Surrounding the pool area is the beautiful spa that houses many therapy rooms. You can indulge in Ayurvedic massages by expert therapists who will help you to refresh and rejuvenate after consultation with experts.",
      fullText: [
        "Surrounding the pool area is the beautiful spa that houses many therapy rooms. You can indulge in Ayurvedic massages by expert therapists who will help you to refresh and rejuvenate after consultation with experts. We offer Shirodhara that will cure sinusitis, migraine & headache among other things or just the basic Ayurveda massage for detox & rejuvenation."
      ],
      imageRight: true
    },
    {
      title: "The Souvenir Shop",
      image: "/Assets/shop.webp",
      shortText: "At the souvenir Shop, you can buy organic food ingredients, such as quinoa, soya flour, or jaggery powder along with ghee from the Gau Shala. You can also shop for pyramids in every size recommended to you by the experts from the resort.",
      fullText: [
        "At the souvenir Shop, you can buy organic food ingredients, such as quinoa, soya flour, or jaggery powder along with ghee from the Gau Shala. You can also shop for pyramids in every size recommended to you by the experts from the resort. The pyramids can be used for the improvement of jobs, education, career, luck, and money among other things."
      ],
      imageRight: true
    },
    {
      title: "The Gau Shala",
      image: "/Assets/Picture23.webp",
      shortText: "As you enter the resort and walk towards the end you will be greeted by several cows living peacefully at The Gau Shala. This is the centre that supplies the resort with fresh milk, curd, and ghee used at the restaurant. This is also the very same ashram used by a hermit (Babaji), for his meditation years ago.",
      fullText: [
        "As you enter the resort and walk towards the end you will be greeted by several cows living peacefully at The Gau Shala. This is the centre that supplies the resort with fresh milk, curd, and ghee used at the restaurant. This is also the very same ashram used by a hermit (Babaji), for his meditation years ago. Every year on September 2nd, an annual holy event is held to commemorate and pay respect to the Babaji who worshipped the Sun God and possessed spiritual powers. As a guest of the resort, you are more than welcome to indulge in Gau Seva if you so desire."
      ],
      imageRight: true
    },
    {
      title: "The Temple",
      image: "/Assets/Picture24.png.bv.webp",
      shortText: "The temple right in front of the Gau Shala houses Shri Ganesh, Goddess Durga, and Shri Hanuman. Built in the shape of a Pyramid to harness the cosmic powers, the temple is a good place to begin your morning. The Ganesh statue was actually unearthed from the ground around which the temple is actually built. Surrounding the temple beautifully is the concept garden based on the nine planets (Nav Grah) (Nakshatra) and the zodiac (Rashi signs).",
      fullText: [
        "The temple right in front of the Gau Shala houses Shri Ganesh, Goddess Durga, and Shri Hanuman. Built in the shape of a Pyramid to harness the cosmic powers, the temple is a good place to begin your morning. The Ganesh statue was actually unearthed from the ground around which the temple is actually built. Surrounding the temple beautifully is the concept garden based on the nine planets (Nav Grah) (Nakshatra) and the zodiac (Rashi signs). The trees planted in these gardens are according to the stars and the planets. The names of the trees and plants are listed on the board here to help you understand their uses and healing properties. You can also plant trees accordingly in your house garden for positive benefits."
      ],
      imageRight: true
    }
  ];

  return (
    <section
      className="bg-content bg-center bg-repeat py-12 px-4 md:px-6"
      style={{ backgroundImage: "url('/Assets/leaves.webp')" }}
    >
      <div className="bg-opacity-40">
        <h2 className="text-4xl md:text-5xl text-black font-bold text-center mb-10">
          OUR FACILITIES
        </h2>

        <div className="max-w-6xl mx-auto space-y-8">
          {facilities.map((facility, index) => (
            <FacilityCard key={index} facility={facility} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FacilityCard = ({ facility }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row items-start gap-6 p-4 md:p-6 h-full ${facility.imageRight ? 'md:flex-row-reverse' : ''}`}>
      {/* Image Section */}
      <div className="w-full md:w-[40%] h-full">
        <img
          src={facility.image}
          alt={facility.title}
          className="w-full h-[300px] object-cover rounded-xl shadow-lg"
        />
      </div>

      {/* Text Section */}
      <div className="w-full md:w-[60%] h-full flex flex-col">
        <h3 className="text-2xl md:text-2xl font-semibold mb-3 text-gray-800">
          {facility.title}
        </h3>
        
        {isExpanded ? (
          <div className="flex-grow">
            {facility.fullText.map((paragraph, idx) => (
              <p key={idx} className="text-gray-600 text-base md:text-md leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-base md:text-md leading-relaxed mb-4 flex-grow">
            {facility.shortText}
          </p>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-auto w-fit px-4 py-2 bg-[#044D57] text-white rounded-lg hover:bg-black transition-colors"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      </div>
    </div>
  );
};

export default ResortFacilityList;