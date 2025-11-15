import Image from "next/image";
import Navbar from "@/components/Navbar";
import LandingTitle from "@/components/MainPage/LandingTitle";
import AboutSection from "@/components/MainPage/AboutSection";
import ProductShowcase from "@/components/MainPage/ProductShowcase";
import ImageGallery from "@/components/MainPage/ImageGallery";
import CallToAction from "@/components/MainPage/CallToAction";
import HistoryPage from "@/components/MainPage/HistoryPage";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between">
      <Navbar />
      {/* Full-Screen Landing Section */}
      <div className="h-screen w-full">
        <LandingTitle />
      </div>
      {/* About Section */}
      <div className="w-full">
        <AboutSection />
      </div>
      {/* Product Showcase */}
      <div id="products" className="w-full">
        <ProductShowcase />
      </div>
      {/* Image Gallery */}
      <div className="w-full">
        <ImageGallery />
      </div>
      {/* Call to Action */}
      <div className="w-full">
        <CallToAction />
      </div>
      {/* History Section */}
      <div className="w-full bg-white">
        <HistoryPage />
      </div>
    </main>
  );
}
