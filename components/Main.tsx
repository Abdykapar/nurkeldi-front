import Header from "./Header";
import RedButton from "./buttons/RedButton";
import GrayButton from "./buttons/GrayButton";
import IconButton from "./buttons/IconButton";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Whatsapp from "./icons/Whatsapp";
import Telegram from "./icons/Telegram";
import AboutUs from "./AboutUs";
import Objects from "./Objects";
import News from "./News";
import AdditionalInfo from "./AdditionalInfo";
import Feedback from "./Feedback";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Footer from "./Footer";
import RequestCall from "./RequestCall";

const menus = [
  {
    name: "О Нас",
    link: "#about-us"
  },
  {
    name: "Объекты",
    link: "#objects"
  },
  {
    name: "Новости",
    link: "#news"
  },
  {
    name: "Полезное",
    link: "#additional-info"
  },
  {
    name: "Отзывы",
    link: "#feedback"
  },
  {
    name: "Контакты",
    link: "#contact"
  }
];

export default function Main() {
  return (
    <>
      <div className="main-component">
        <div className="max-w-330 mx-auto">
          <div className="flex justify-between flex-col h-screen pb-26">
            <Header menus={menus} />

            <div className="flex flex-col items-start justify-center gap-4 mt-16 max-w-2xl">
              <h1 className="text-white text-5xl font-bold">
                Надёжное строительство – гарантия вашего комфорта!
              </h1>
              <p className="text-white text-lg font-medium mb-8">
                Опыт, профессионализм и современные технологии в каждом проекте. Мы создаём надёжные и
                эстетичные объекты, учитывая все ваши пожелания. Гарантируем качество, соблюдение сроков и
                индивидуальный подход!
              </p>
              <div className="flex gap-4">
                <RequestCall />
                <GrayButton label="Объекты" />
              </div>
            </div>

            <div className="flex items-center justify-between gap-8">
              <div className="flex items-center gap-8">
                <div>
                  <div className="text-white text-lg font-medium">+996 555 555 555</div>
                  <div className="text-white text-lg font-medium">+996 555 555 555</div>
                  <div className="text-white text-lg font-medium">+996 555 555 555</div>
                </div>
                <div className="flex items-center gap-4">
                  <IconButton>
                    <Facebook />
                  </IconButton>
                  <IconButton>
                    <Instagram />
                  </IconButton>
                  <IconButton>
                    <Whatsapp />
                  </IconButton>
                  <IconButton>
                    <Telegram />
                  </IconButton>
                </div>
              </div>

              <div className="flex items-center gap-12">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="text-white text-4xl font-medium">10+</div>
                  <div className="text-white">Лет в строительстве</div>
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="text-white text-4xl font-medium">6</div>
                  <div className="text-white">Объектов</div>
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="text-white text-4xl font-medium">451+</div>
                  <div className="text-white">Счастилвый клиентов</div>
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="text-white text-4xl font-medium">2</div>
                  <div className="text-white">Строящийся объекты</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AboutUs />
      <Objects />
      <News />
      <AdditionalInfo />
      <Feedback />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
