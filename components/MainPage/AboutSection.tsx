import Image from "next/image";
import "@/app/globals.css";

export default function AboutSection() {
  const features = [
    {
      icon: "🏆",
      title: "คุณภาพพรีเมียม",
      description: "ผลิตภัณฑ์ที่ได้มาตรฐาน อย. และได้รับรางวัลมากมาย"
    },
    {
      icon: "🌿",
      title: "เพื่อสุขภาพ",
      description: "ไร้ไขมันทรานส์ ดีต่อสุขภาพ ปลอดภัยทุกคำ"
    },
    {
      icon: "❤️",
      title: "ทำด้วยใจ",
      description: "คัดสรรวัตถุดิบคุณภาพ ผลิตด้วยความใส่ใจ"
    },
    {
      icon: "⭐",
      title: "รสชาติเยี่ยม",
      description: "อร่อยเด็ด ได้รับการยอมรับจากลูกค้ากว่า 30,000 ชิ้น"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/5.jpg"
              alt="Holy Bake Products"
              layout="fill"
              objectFit="cover"
              className="hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div>
            <h2
              className="text-4xl md:text-5xl font-bold text-customGold mb-6"
              style={{ fontFamily: 'Thai' }}
            >
              เกี่ยวกับเรา
            </h2>
            <div className="w-24 h-1 bg-customGold mb-6"></div>
            <p
              className="text-lg text-gray-700 mb-6 leading-relaxed"
              style={{ fontFamily: 'Thai' }}
            >
              HoLy Bake เริ่มต้นจากความตั้งใจที่จะสร้างสรรค์ขนมเพื่อสุขภาพที่อร่อยและมีคุณภาพ
              ด้วยนวัตกรรมพิเศษในการอบรีดน้ำมันทิ้งให้หมด ทำให้ได้ครองแครงที่กรอบอร่อย
              ไร้น้ำมัน และเก็บได้นานถึง 6 เดือน
            </p>
            <p
              className="text-lg text-gray-700 mb-8 leading-relaxed"
              style={{ fontFamily: 'Thai' }}
            >
              เราได้รับการยอมรับจากสื่อมวลชนและลูกค้ามากมาย มีตัวแทนจำหน่ายกว่า 30 สาขา
              ทั่วกรุงเทพและต่างจังหวัด ด้วยการันตียอดขายกว่า 30,000 ชิ้น
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-amber-100 px-6 py-3 rounded-full">
                <span
                  className="text-customGold font-bold text-lg"
                  style={{ fontFamily: 'Thai' }}
                >
                  ก่อตั้งปี 2014
                </span>
              </div>
              <div className="bg-amber-100 px-6 py-3 rounded-full">
                <span
                  className="text-customGold font-bold text-lg"
                  style={{ fontFamily: 'Thai' }}
                >
                  มาตรฐาน อย.
                </span>
              </div>
              <div className="bg-amber-100 px-6 py-3 rounded-full">
                <span
                  className="text-customGold font-bold text-lg"
                  style={{ fontFamily: 'Thai' }}
                >
                  30+ สาขา
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3
                className="text-xl font-bold text-customGold mb-3"
                style={{ fontFamily: 'Thai' }}
              >
                {feature.title}
              </h3>
              <p
                className="text-gray-600"
                style={{ fontFamily: 'Thai' }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
