import React from 'react';
import { FaCalendarAlt, FaUser, FaClock, FaTag } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Articles from "../../components/Our Rooms/post.json";

const BlogsCards = () => {
  const router = useRouter();
  console.log(Articles);

  const truncateDescription = (text) => {
    const words = text.split(' ');
    if (words.length > 15) {
      return words.slice(0, 15).join(' ') + '...';
    }
    return text;
  };
  return (
    <>

      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              LATEST ARTICLES
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore our collection of spiritual and wellness articles written by our experts
            </p>
          </div>

          {/* Cards Grid with Equal Height */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
              >
                {/* Image with Zoom Effect */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content with Fixed Height */}
                <div className="p-6 flex flex-col" style={{ minHeight: '300px' }}>
                  {/* Title */}
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {article.title}
                  </h3>

                  {/* Meta Information with Icons */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <FaCalendarAlt className="mr-1" /> {article.date}
                    </span>
                    <span className="flex items-center">
                      <FaUser className="mr-1" /> {article.author}
                    </span>
                    <span className="flex items-center">
                      <FaClock className="mr-1" /> {article.time}
                    </span>
                    <span className="flex items-center">
                      <FaTag className="mr-1" /> {article.category}
                    </span>
                  </div>

                  {/* Truncated Description */}
                  <p className="text-gray-600 mb-4">
                    {truncateDescription(article.description)}
                  </p>
                  {/* Read More Button at Bottom */}
                  <div className="mt-auto">
                    <button
                      type="button"
                      className="w-fit px-4 py-2 bg-[#044D57] text-white rounded-lg hover:bg-[#03333a] transition-colors duration-300"
                      onClick={() => router.push(`/blogs/${article.id}`)}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default BlogsCards