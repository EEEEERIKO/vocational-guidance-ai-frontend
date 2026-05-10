"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content/landing";

export function TopNavbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-background/70 shadow-2xl shadow-primary/5 backdrop-blur-3xl">
      <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-6 py-4 md:px-8">
        <div className="bg-gradient-to-r from-primary to-primary-container bg-clip-text font-headline text-2xl font-bold tracking-tight text-transparent">
          OrientaAI
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
            <Link
              key={link.label}
              className={
                isActive
                  ? "border-b-2 border-primary pb-1 text-primary transition-all duration-300"
                  : "text-slate-400 transition-all duration-300 hover:border-b-2 hover:border-primary/40 hover:pb-1 hover:text-white"
              }
              href={link.href}
            >
              {link.label}
            </Link>
          );})}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/login" className="px-4 py-2 font-medium text-slate-400 transition-colors hover:text-white">
            Login
          </Link>
          <Link
            href="/login/register"
            className="rounded-full border border-primary/30 px-4 py-2 font-medium text-primary transition-colors hover:bg-primary/10"
          >
            Crear cuenta
          </Link>
          <Link href="/platform" className="rounded-full bg-gradient-to-r from-primary to-primary-container px-5 py-2.5 font-bold text-[#001e4a] transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95 md:px-6">
            Plataforma
          </Link>
        </div>
      </div>
    </nav>
  );
}
