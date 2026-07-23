import Header from "@/components/Header";
import VacanciesHero from "@/components/vacancies/VacanciesHero";
import VacanciesList from "@/components/vacancies/VacanciesList";
import VacanciesForm from "@/components/vacancies/VacanciesForm";
import Footer from "@/components/Footer";
import AboutUs from "@/components/AboutUs";
import Contact from "@/components/Contact";

const menus = [
  { name: "О Нас", link: "/about" },
  { name: "Объекты", link: "/#objects" },
  { name: "Новости", link: "/#news" },
  { name: "Услуги", link: "/#additional-info" },
  { name: "Отзывы", link: "/#feedback" },
  { name: "Контакты", link: "/#contact" },
];

export default function VacanciesPage() {
  return (
    <>
      <div className="header-component">
        <div className="max-w-330 mx-auto px-4 md:px-0">
          <div className="pb-26">
            <Header menus={menus} />
          </div>
        </div>
      </div>
      <AboutUs back={true} title="ХОТИТЕ РАБОТАТЬ В" />
      {/* <VacanciesHero /> */}
      <VacanciesList />
      <VacanciesForm />
      <Contact />
      <Footer />
    </>
  );
}
