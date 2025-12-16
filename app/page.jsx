"use client";
import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Carousel from '@/components/Carousel';
import RoomSection from '@/components/RoomSection';
import ImageOverlay from '@/components/ImageOverlay';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Parallax from '@/components/Parallax';

export default function Home() {
  

  return (
    <div className="min-h-screen bg-white">
     
      <Hero />
      <About/>
      <RoomSection />
      <Carousel />
      <ImageOverlay />
      <Experience/>
      <Parallax/>
    </div>
  );
}