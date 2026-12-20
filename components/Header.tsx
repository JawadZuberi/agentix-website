"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav } from "@/lib/site";
import Navigation from "./navigation/Navigation";

export function Header() {
  const pathname = usePathname();
  const service = pathname.match(/^\/services\/([a-z0-9-]+)\/?$/)?.[1];
  const contact = service ? `/contact?service=${service}#enquiry` : pathname === "/" ? "#contact" : "/contact";
  return (
    <Navigation key={pathname} pathname={pathname} links={nav}
      brand={<Logo />} Anchor={Link} contact={contact} preview={false} />
  );
}

