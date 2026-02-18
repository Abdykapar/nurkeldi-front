import Image from "next/image";
import SearchIcon from "./icons/SearchIcon";
import ProfileIcon from "./icons/ProfileIcon";
import GreenButton from "./buttons/GreenButton";
import IconButton from "./buttons/IconButton";
import SearchButton from "./SearchButton";
import LoginIn from "./LoginIn";

export default function Header() {
  return (
    <div className="flex items-center justify-between h-[96px]">
      <Image src="/logo.png" alt="Logo" width={160} height={48} />

      <ul className="flex text-white items-center justify-center gap-8">
        <li>
          <a href="#about-us">О Нас</a>
        </li>
        <li>
          <a href="#objects">Объекты</a>
        </li>
        <li>
          <a href="#news">Новости</a>
        </li>
        <li>
          <a href="#additional-info">Полезное</a>
        </li>
        <li>
          <a href="#feedback">Отзывы</a>
        </li>
        <li>
          <a href="#contact">Контакты</a>
        </li>
      </ul>

      <div className="flex items-center justify-center gap-8">
        <div className="text-white">Рус</div>
        <SearchButton />
        <IconButton>
          <ProfileIcon />
        </IconButton>
        <LoginIn />
      </div>
    </div>
  );
}
