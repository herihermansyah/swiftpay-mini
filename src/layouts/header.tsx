"use client";
import Logo from "@/components/logo";
import MenuNav from "@/components/menu-nav";
import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/user-avatar";
import { cn } from "@/lib/cn";
import { Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const Header = () => {
  const [visible, setVisible] = useState(true);
  const [isToggle, setIsToggle] = useState(false);
  const lastScrollY = useRef<number>(0);
  const menuClickOutside = useRef<HTMLDivElement>(null);

  // ============> "handle scroll" while window scrolling
  // hide header and hide the menu while open
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setVisible(false);
        setIsToggle(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isToggle]);

  // ============> "handle menu" while window click outside
  // close the menu while click outside
  useEffect(() => {
    if (!isToggle) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuClickOutside.current &&
        !menuClickOutside.current.contains(event.target as Node)
      ) {
        setIsToggle(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isToggle]);

  return (
    <div
      ref={menuClickOutside}
      className={cn(
        "transition-transform duration-300 ease-in-out",
        "mt-3 bg-gray-200 h-15 px-2 rounded-xl",
        visible ? "translate-y-0" : "-translate-y-24",
      )}
    >
      {/* => desktop view */}
      <div className="hidden sm:flex h-full items-center justify-between">
        <Logo />
        <MenuNav />
        <UserAvatar />
      </div>
      {/* => mobile view */}
      <div className="flex sm:hidden items-center h-full justify-between">
        <Logo />
        <Button
          variant={"outline"}
          onClick={() => setIsToggle((prev) => !prev)}
        >
          {isToggle ? <X /> : <Menu />}
        </Button>
      </div>
      <div
        className={cn(
          "flex sm:hidden flex-col items-center justify-center gap-3",
          "bg-gray-200 mt-3 p-4 rounded-xl",
          isToggle ? "translate-0" : "-translate-y-100",
          "transition-all duration-300 ease-in-out",
        )}
      >
        <MenuNav className="flex-col gap-3" />
        <UserAvatar />
      </div>
    </div>
  );
};

export default Header;
