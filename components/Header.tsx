import Image from "next/image";
import SearchIcon from "./icons/SearchIcon";
import ProfileIcon from "./icons/ProfileIcon";

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <Image src="/logo.png" alt="Logo" width={160} height={48} />

      <ul className="flex items-center justify-center gap-8">
        <li>О Нас</li>
        <li>Объекты</li>
        <li>Новости</li>
        <li>Полезное</li>
        <li>Отзывы</li>
        <li>Контакты</li>
      </ul>

      <div className="flex items-center justify-center gap-4">
        <div>Рус</div>
        <button>
          <SearchIcon />
        </button>
        <button>
          <ProfileIcon />
        </button>
        <button>Войти</button>
      </div>
    </div>
  );
}
