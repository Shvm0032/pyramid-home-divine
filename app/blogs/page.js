"use client";
import BlogsHeroSection from "../../components/Blogs/BlogsHeroSection";
import BlogsCards from "../../components/Blogs/BlogsCards";

export default function page() {
  return (
    <div className="min-h-screen bg-white">
      <BlogsHeroSection />
      <BlogsCards />
    </div>
  );
}
