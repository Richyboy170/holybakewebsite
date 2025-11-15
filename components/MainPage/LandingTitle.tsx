import Image from "next/image";
import "@/app/globals.css";

export default function LandingTitle() {
  return (
    <div className="relative h-screen">
      {/* Background Image with Overlay */}
      <Image
        src="/images/1.jpg"
        alt="Holy Bake - Delicious Healthy Desserts"
        layout="fill"
        objectFit="cover"
        quality={100}
        priority
        className="brightness-75"
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

      {/* Centered Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 z-10">
        <div className="mb-8 animate-fade-in">
          <div
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 drop-shadow-2xl"
            style={{ fontFamily: 'Thai' }}
          >
            HoLy Bake
          </div>
          <div
            className="text-2xl md:text-4xl lg:text-5xl text-amber-200 mb-8 drop-shadow-lg"
            style={{ fontFamily: 'Thai' }}
          >
            ขนมอร่อย มีคุณภาพ ไร้ไขมันทรานส์
          </div>
          <div
            className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-10"
            style={{ fontFamily: 'Thai' }}
          >
            เจ้าแรก เจ้าเดียว ครองแครงกรอบด้วยนวัตกรรมอบรีดน้ำมันทิ้งให้หมด
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="bg-customGold hover:bg-amber-600 text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              style={{ fontFamily: 'Thai' }}
            >
              ดูสินค้า
            </a>
            <a
              href="https://lin.ee/bVfZY6h"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-2 border-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
              style={{ fontFamily: 'Thai' }}
            >
              ติดต่อเรา
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  );
}
