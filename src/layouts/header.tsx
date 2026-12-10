"use client";
import Logo from "@/components/logo";
import MenuNav from "@/components/menu-nav";
import UserAvatar from "@/components/user-avatar";
import React, { useEffect, useRef, useState } from "react";

const Header = () => {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`mt-3 flex items-center justify-between bg-gray-200 h-15 px-2 rounded-xl transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-24"
      }`}
    >
      <Logo />
      <MenuNav />
      <UserAvatar />
    </div>
  );
};

export default Header;
