"use client";
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[100vh] lg:h-[100vh] overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="../../Assets/Website video (1) (1).mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Overlay Content */}
     <div className="relative z-10 h-full flex items-end">
  <div className="w-full px-4 pb-12 md:pb-16"> {/* px-4 for a bit of breathing room */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="w-full"
    >
      <div className="bg-transparent rounded-2xl mt-[80px] md:mt-[120px] p-2">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-left">
          EXPERIENCE GATEWAY
        </h1>
        <p className="text-md md:text-3xl lg:text-4xl font-semibold text-white mb-4 text-left">
          Straight centre for rejuvenation & transformation
        </p>
      </div>
    </motion.div>
  </div>
</div>

    </section>
  );
}