import Image from "next/image";
import SearchIcon from "./icons/SearchIcon";
import ProfileIcon from "./icons/ProfileIcon";
import GreenButton from "./buttons/GreenButton";
import IconButton from "./buttons/IconButton";

export default function Header() {
  return (
    <div className="flex items-center justify-between h-[96px]">
      <Image src="/logo.png" alt="Logo" width={160} height={48} />

      <ul className="flex text-white items-center justify-center gap-8">
        <li>О Нас</li>
        <li>Объекты</li>
        <li>Новости</li>
        <li>Полезное</li>
        <li>Отзывы</li>
        <li>Контакты</li>
      </ul>

      <div className="flex items-center justify-center gap-8">
        <div className="text-white">Рус</div>
        <IconButton>
          <SearchIcon />
        </IconButton>
        <IconButton>
          <ProfileIcon />
        </IconButton>
        <GreenButton label="Войти" />
      </div>
    </div>
  );
}
