"use client";

import { usePathname } from "next/navigation";
import { HeaderLift } from "@/components/headers/HeaderLift";

export function Header() {
  const pathname = usePathname();
  if (
    pathname === "/header-options" ||
    pathname === "/look-options" ||
    pathname === "/page-directions"
  ) {
    return null;
  }
  return <HeaderLift />;
}
