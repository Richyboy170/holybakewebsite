import React from "react";
import "@/app/globals.css";

const RecommendedPage = () => {
  const products = [
    {
      id: 1,
      name: "เค้กวันเกิด",
      nameEn: "Birthday Cake",
      description: "เค้กสดใหม่ เต็มไปด้วยสตรอว์เบอร์รี่และบลูเบอร์รี่",
      image: "/images/2.jpg",
      alt: "Fresh strawberry and blueberry birthday cake"
    },
    {
      id: 2,
      name: "ทาร์ตผลไม้",
      nameEn: "Fruit Tarts",
      description: "ทาร์ตผลไม้สดหลากหลายรสชาติ ด้วยคุณภาพพรีเมี่ยม",
      image: "/images/4.jpg",
      alt: "Assorted fruit tarts and desserts"
    },
    {
      id: 3,
      name: "ทิรามิสุ",
      nameEn: "Tiramisu",
      description: "ทิรามิสุสูตรพิเศษ เนื้อนุ่ม รสชาติกลมกล่อม",
      image: "/images/5.jpg",
      alt: "Special tiramisu dessert cup"
    },
    {
      id: 4,
      name: "ทาร์ตบลูเบอร์รี่",
      nameEn: "Blueberry Tarts",
      description: "ทาร์ตบลูเบอร์รี่สดใหม่ รสชาติเข้มข้น",
      image: "/images/8.jpg",
      alt: "Fresh blueberry and fruit tarts collection"
    },
    {
      id: 5,
      name: "บราวนี่พรีเมี่ยม",
      nameEn: "Premium Brownies",
      description: "บราวนี่และของว่างในกล่องของขวัญสวยงาม",
      image: "/images/9.jpg",
      alt: "Premium brownie and dessert gift boxes"
    },
    {
      id: 6,
      name: "ชุดของขวัญบราวนี่",
      nameEn: "Brownie Gift Sets",
      description: "บราวนี่ handmade ในบรรจุภัณฑ์พิเศษ",
      image: "/images/12.jpg",
      alt: "Handmade brownie gift boxes"
    }
  ];

  return (
    <main style={{ fontFamily: "Thai" }} className="bg-gradient-to-b from-yellow-50 to-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center" style={{ backgroundImage: "url('/images/6.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center" style={{ fontFamily: "Thai" }}>
            สินค้าแนะนำ
          </h1>
          <p className="text-xl md:text-2xl text-center max-w-2xl">
            ขนมอร่อย มีคุณภาพ ไร้ไขมันทรานส์
          </p>
          <p className="text-lg md:text-xl text-center mt-2 text-yellow-300">
            Recommended Products - Quality Desserts
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-customGold mb-4">
            ผลิตภัณฑ์คุณภาพจากเรา
          </h2>
          <p className="text-gray-600 text-lg">
            เลือกสรรวัตถุดิบคุณภาพดีที่สุด ผลิตด้วยความใส่ใจในทุกขั้นตอน
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-2 border-yellow-100 hover:border-customGold"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-customGold font-semibold mb-3">
                  {product.nameEn}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Display Case Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-orange-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-customGold mb-8">
            หน้าร้านของเรา
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img
                src="/images/7.jpg"
                alt="Holy Bake product display case"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img
                src="/images/10.jpg"
                alt="Holy Bake store display"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-customGold text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            สั่งซื้อสินค้าของเรา
          </h2>
          <p className="text-xl mb-8">
            เปิดให้บริการ / Open/Delivery: 10.00-18.00 น.
          </p>
          <p className="text-lg mb-6">
            สั่งซื้อออนไลน์ได้ตลอด 24 ชั่วโมง
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a
              href="https://lin.ee/bVfZY6h"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-customGold px-8 py-3 rounded-full font-bold hover:bg-yellow-100 transition-colors duration-300 shadow-lg"
            >
              สั่งซื้อผ่าน Line
            </a>
            <a
              href="https://facebook.com/profile.php?id=61552901286754"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-customGold px-8 py-3 rounded-full font-bold hover:bg-yellow-100 transition-colors duration-300 shadow-lg"
            >
              ติดต่อผ่าน Facebook
            </a>
          </div>
          <p className="mt-8 text-lg">
            📞 096-843-5700
          </p>
        </div>
      </section>
    </main>
  );
};

export default RecommendedPage;
