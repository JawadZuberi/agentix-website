"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/lib/site";
import Navigation from "./navigation/Navigation";

export function Header() {
  const pathname = usePathname();
  return (
    <Navigation key={pathname} pathname={pathname} links={nav}
      brand={<Logo />} Anchor={Link} contact={pathname === "/" ? "#contact" : "/contact"} preview={false} />
  );
}
