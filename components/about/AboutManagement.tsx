import Image from "next/image";

const MANAGEMENT = [
  {
    name: "Мамашарип Ысманов",
    role: "Основатель компании Нуркелди Курулуш",
    image: "/customer.png",
  },
  {
    name: "Манасбек Мамашарипов",
    role: "Генеральный директор Нуркелди Курулуш",
    image: "/about-us.png",
  },
];

export default function AboutManagement() {
  return (
    <section className="mt-[80px] py-[80px] relative">
      <div className="max-w-[1320px] mx-auto px-4 md:px-0">
        <h2 className="text-center text-[var(--color-red)] text-[28px] font-medium mb-12">
          УПРАВЛЕНИЕ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MANAGEMENT.map((person, index) => (
            <div
              key={person.name}
              className={`flex gap-4 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              {/* <div className="relative w-full h-[448px]"> */}
              <Image
                src={person.image}
                alt={person.name}
                width={318}
                height={448}
              />
              {/* </div> */}
              <div className="px-6 flex flex-col justify-center">
                <p className="text-white text-[24px]">{person.name}</p>
                <p className="text-gray-400 text-[16px] mt-2">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 absolute bottom-0 left-0 w-full h-[60%] z-[-1]">
        <div className="bg-[#2C2C2C] flex-1 rounded"></div>
        <div className="bg-[#2C2C2C] flex-1 rounded"></div>
      </div>
    </section>
  );
}
