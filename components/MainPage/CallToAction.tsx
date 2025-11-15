import "@/app/globals.css";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600">
      <div className="container mx-auto px-4 text-center">
        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          style={{ fontFamily: 'Thai' }}
        >
          พร้อมลิ้มลองความอร่อยแล้วหรือยัง?
        </h2>
        <p
          className="text-xl md:text-2xl text-white mb-10 max-w-3xl mx-auto"
          style={{ fontFamily: 'Thai' }}
        >
          สั่งซื้อขนมเพื่อสุขภาพจาก HoLy Bake วันนี้
          และสัมผัสรสชาติที่อร่อยไร้ไขมันทรานส์
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="https://lin.ee/bVfZY6h"
            className="bg-white text-customGold px-10 py-4 rounded-full font-bold text-xl hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            style={{ fontFamily: 'Thai' }}
          >
            สั่งซื้อทาง Line
          </Link>
          <Link
            href="https://www.facebook.com/profile.php?id=61552901286754"
            className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            style={{ fontFamily: 'Thai' }}
          >
            ติดตาม Facebook
          </Link>
        </div>
        <p
          className="text-white mt-8 text-lg"
          style={{ fontFamily: 'Thai' }}
        >
          #คิดถึงขนมเพื่อสุขภาพคิดถึงเรา #HolyBake
        </p>
      </div>
    </section>
  );
}
