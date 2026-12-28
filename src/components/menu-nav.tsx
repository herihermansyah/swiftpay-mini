import { cn } from "@/lib/cn";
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

interface MenuNavType {
  className?: string;
}

const MenuNav = ({ className }: MenuNavType) => {
  return (
    <nav aria-label="header menu navigation">
      <ul className={cn("flex items-center gap-7 capitalize", className)}>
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
