import React, { useState } from 'react';

const EventsGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const galleryImages = [
    { src: '../../Assets/event/IMG-20250610-WA0025.webp', alt: 'Meditation Hall', cols: 1, rows: 1 },
    { src: '../../Assets/event/IMG-20250610-WA0028.webp', alt: 'Yoga Session', cols: 1, rows: 2 },
    { src: '../../Assets/event/IMG-20250610-WA0030.webp', alt: 'Ayurvedic Treatment', cols: 1, rows: 1 },
    { src: '../../Assets/event/IMG-20250610-WA0029.webp', alt: 'Fire Ceremony', cols: 2, rows: 1 },
    { src: '../../Assets/live-counters.webp', alt: 'Resort View', cols: 1, rows: 1 },
    { src: '../../Assets/Multi-cuisine-catering.webp', alt: 'Pool Area', cols: 1, rows: 2 },
  ];

  const openFullscreen = (image) => {
    setSelectedImage(image);
    setIsFullscreen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = (e) => {
    e.stopPropagation();
    setIsFullscreen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Event Gallery
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A glimpse into celebrations hosted at our stunning venue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className={`relative rounded-[10px] overflow-hidden cursor-pointer ${image.rows === 2 ? 'row-span-2' : ''} ${image.cols === 2 ? 'col-span-2' : ''}`}
                onClick={() => openFullscreen(image)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover rounded-[10px] hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeFullscreen}
        >
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <button 
              className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300 z-10 bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center mb-4"
              onClick={closeFullscreen}
            >
              &times;
            </button>
            <div className="w-full max-w-[90vw] h-[70vh] flex items-center justify-center">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EventsGallery;