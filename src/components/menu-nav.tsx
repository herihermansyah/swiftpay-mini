import Link from "next/link";
import React from "react";

interface MenuNavDataTypes {
  title: string;
  href: string;
}

const menuNavData: MenuNavDataTypes[] = [
  { title: "dashboard", href: "/" },
  { title: "transfer", href: "/" },
  { title: "activity", href: "/" },
  { title: "cards", href: "/" },
];

const MenuNav = () => {
  return (
    <nav aria-label="header menu navigation">
      <ul className="flex items-center gap-7 capitalize">
        {menuNavData.map((item) => (
          <li key={item.title}>
            <Link href={item.href}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MenuNav;
