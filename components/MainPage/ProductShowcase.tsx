"use client";
import Image from "next/image";
import "@/app/globals.css";

export default function ProductShowcase() {
  const products = [
    {
      id: 1,
      image: "/images/2.jpg",
      title: "ครองแครงไฮโซ",
      description: "ครองแครงกรอบอร่อย ไร้น้ำมัน ไร้ไขมันทรานส์"
    },
    {
      id: 2,
      image: "/images/4.jpg",
      title: "ทาร์ตพรีเมียม",
      description: "ทาร์ตคุณภาพสูง หลากหลายรสชาติ"
    },
    {
      id: 3,
      image: "/images/7.jpg",
      title: "ขนมหลากหลาย",
      description: "ขนมเพื่อสุขภาพ มีคุณภาพ"
    },
    {
      id: 4,
      image: "/images/10.jpg",
      title: "ของว่างพรีเมียม",
      description: "ของว่างอร่อย สำหรับทุกโอกาส"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold text-customGold mb-4"
            style={{ fontFamily: 'Thai' }}
          >
            สินค้าแนะนำ
          </h2>
          <div className="w-24 h-1 bg-customGold mx-auto mb-4"></div>
          <p
            className="text-xl text-gray-700 max-w-2xl mx-auto"
            style={{ fontFamily: 'Thai' }}
          >
            ขนมอร่อย มีคุณภาพ ไร้ไขมันทรานส์
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-bold text-customGold mb-2"
                  style={{ fontFamily: 'Thai' }}
                >
                  {product.title}
                </h3>
                <p
                  className="text-gray-600"
                  style={{ fontFamily: 'Thai' }}
                >
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
