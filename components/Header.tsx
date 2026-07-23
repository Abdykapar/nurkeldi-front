import Image from "next/image";
import ProfileIcon from "./icons/ProfileIcon";
import IconButton from "./buttons/IconButton";
import SearchButton from "./SearchButton";
import LoginIn from "./LoginIn";
import LanguageSelector from "./LanguageSelector";

export default function Header({ menus }: { menus: { name: string; link: string }[] }) {
  return (
    <div className="flex items-center justify-between h-24">
      <Image src="/logo.png" alt="Logo" width={160} height={48} />

      <ul className="flex text-white items-center justify-center gap-8">
        {menus.map((i) => (
          <li key={i.link}>
            <a href={i.link}>{i.name}</a>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-8">
        <LanguageSelector />
        <SearchButton />
        <IconButton>
          <ProfileIcon />
        </IconButton>
        <LoginIn />
      </div>
    </div>
  );
}
