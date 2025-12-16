"use client";
import GalleryBanner from "/components/Gallery & Reviews/PhotoGallery/GalleryBanner";
import GallerySlider from "/components/Gallery & Reviews/PhotoGallery/GallerySlider";
import GalleryAll from "/components/Gallery & Reviews/PhotoGallery/GalleryAll";

export default function galleryReviews() {
  return (
    <div className="min-h-screen bg-white">
      <GalleryBanner />
      <GallerySlider />
      <GalleryAll />
    </div>
  );
}
