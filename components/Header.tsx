import Image from "next/image";
import SearchButton from "./SearchButton";
import LoginIn from "./LoginIn";
import LanguageSelector from "./LanguageSelector";
import ProfileDropdown from "./ProfileDropdown";
import MobileNav from "./MobileNav";

export default function Header({ menus }: { menus: { name: string; link: string }[] }) {
  return (
    <div className="flex items-center justify-between h-16 md:h-24 px-4 md:px-0">
      <Image src="/logo.png" alt="Logo" width={120} height={36} className="md:w-[160px] md:h-[48px]" />

      <ul className="hidden md:flex text-white items-center justify-center gap-8">
        {menus.map((i) => (
          <li key={i.link}>
            <a href={i.link}>{i.name}</a>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-center gap-8">
        <LanguageSelector />
        <SearchButton />
        <ProfileDropdown />
        <LoginIn />
      </div>

      <MobileNav menus={menus} />
    </div>
  );
}
