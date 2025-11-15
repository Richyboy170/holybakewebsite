"use client";
import Image from "next/image";
import "@/app/globals.css";

export default function ImageGallery() {
  const galleryImages = [
    { src: "/images/6.jpg", alt: "Holy Bake delicious pastries" },
    { src: "/images/8.jpg", alt: "Holy Bake premium desserts" },
    { src: "/images/9.jpg", alt: "Holy Bake bakery products" },
    { src: "/images/11.jpg", alt: "Holy Bake product display" },
    { src: "/images/12.jpg", alt: "Holy Bake treats" },
    { src: "/images/13.jpg", alt: "Holy Bake booth display" }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-5xl font-bold text-customGold mb-4"
            style={{ fontFamily: 'Thai' }}
          >
            ผลงานของเรา
          </h2>
          <div className="w-24 h-1 bg-customGold mx-auto mb-4"></div>
          <p
            className="text-xl text-gray-700 max-w-2xl mx-auto"
            style={{ fontFamily: 'Thai' }}
          >
            ชมผลิตภัณฑ์และกิจกรรมของเรา
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
