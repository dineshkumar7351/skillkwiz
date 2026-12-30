"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white shadow-sm">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="SkillKwiz home"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-[#00418d] sm:text-xl">
              SkillKwiz
            </span>
            <span className="text-[10px] text-slate-600 sm:text-xs">
              How much do you know?
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors lg:text-base ${
                pathname === link.href
                  ? "bg-[#eaf2fb] text-[#00418d]"
                  : "text-slate-700 hover:bg-slate-50 hover:text-[#00418d]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button
            type="button"
            className="rounded-md p-2 text-[#00418d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-full flex flex-col border-t border-slate-100 bg-white px-4 py-2 shadow-lg md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`rounded-md px-4 py-3 text-base font-medium ${
                  pathname === link.href
                    ? "bg-[#eaf2fb] text-[#00418d]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
