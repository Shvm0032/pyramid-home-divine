
"use client";
import ReviewsBanner from "/components/Gallery & Reviews/CustomerReviews/ReviewsBanner";
import ReviewsSection from "/components/Gallery & Reviews/CustomerReviews/ReviewsSection"
import ReviewsCTABanner from "/components/Gallery & Reviews/CustomerReviews/ReviewsCTABanner"


export default function page() {
  

  return (
    <div className="min-h-screen bg-white">
     <ReviewsBanner/>
     <ReviewsSection/>
     <ReviewsCTABanner/>
    </div>
  )
};