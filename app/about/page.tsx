import Header from "@/components/Header";
import AboutUs from "@/components/AboutUs";
import AboutManagement from "@/components/about/AboutManagement";
import AboutTeam from "@/components/about/AboutTeam";
import BuildingMedia from "@/components/building/BuildingMedia";
import BuildingGallery from "@/components/building/BuildingGallery";
import BuildingDocs from "@/components/building/BuildingDocs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const menus = [
  { name: "О Нас", link: "/about" },
  { name: "Объекты", link: "/#objects" },
  { name: "Новости", link: "/#news" },
  { name: "Услуги", link: "/#additional-info" },
  { name: "Отзывы", link: "/#feedback" },
  { name: "Контакты", link: "/#contact" },
];

const stats = [
  { value: "10+", label: "Лет в строительстве" },
  { value: "6", label: "Объектов" },
  { value: "451+", label: "Счастилвый клиентов" },
  { value: "2", label: "Строящийся объекты" },
];

export default function AboutPage() {
  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="pb-26">
            <Header menus={menus} />
          </div>
        </div>
      </div>

      <AboutUs back={true} />

      <div className="bg-[var(--color-black)] mt-[80px] py-[56px] px-4 md:px-0">
        <div className="max-w-[1320px] mx-auto grid grid-cols-2 md:flex md:items-center md:justify-around gap-6 md:gap-0">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <span className="text-white text-[28px] md:text-[40px] font-medium">
                {s.value}
              </span>
              <span className="text-gray-400 text-sm md:text-[16px] text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <AboutManagement />
      <AboutTeam />
      <BuildingMedia />
      <BuildingGallery />
      <BuildingDocs title="НАГРАДЫ" />
      <BuildingDocs title="ЛИЦЕНЗИИ" />
      <BuildingDocs title="СЕРТИФИКАТЫ" />
      <Contact />
      <Footer />
    </>
  );
}
