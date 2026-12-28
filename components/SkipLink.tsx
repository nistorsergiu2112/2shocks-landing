"use client";

import { usePathname } from "next/navigation";

export function SkipLink() {
  const pathname = usePathname() || "/";
  const nl = pathname === "/nl" || pathname.startsWith("/nl/");
  return <a className="skip-link" href="#main-content">{nl ? "Ga naar inhoud" : "Skip to content"}</a>;
}
