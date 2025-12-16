import React from 'react'
import Image from 'next/image'
import BannerImg from '@/public/Assets/booking/1234567890.webp'

const BookingHero = () => {
    return (
        <>
            <section className="relative w-full h-[50vh] md:h-screen">
                {/* Background Image */}
                <Image
                    src={BannerImg}
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />

                {/* Text Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 px-4">
                    <h1 className="text-2xl md:text-4xl font-bold mt-[100px] md:mt-[150px] text-white mb-3">
                        Book Your Stay
                    </h1>
                    <p className="text-md md:text-xl text-white max-w-3xl" >
                        Let us make your stay seamless and memorable. Reach out to us for any assistance or visit us for a personalized experience.
                    </p>

                </div>
            </section>
        </>
    )
}

export default BookingHero
