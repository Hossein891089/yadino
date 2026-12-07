"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const PHONE = "09123456789"; // نمونه - بعداً از پنل تغییر می‌کند

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="یادینو"
              width={140}
              height={48}
              className="h-10 md:h-12 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
            <Link href="/" className="hover:text-primary transition">صفحه اصلی</Link>
            <Link href="/about" className="hover:text-primary transition">درباره معلم</Link>
            <Link href="/services" className="hover:text-primary transition">خدمات</Link>
            <Link href="/packages" className="hover:text-primary transition">پکیج‌ها</Link>
            <Link href="/contact" className="hover:text-primary transition">تماس با ما</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 text-primary font-semibold text-sm hover:text-primary-light transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE}
            </a>
            <Link
              href="/register"
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-light transition shadow-sm"
            >
              ثبت‌نام / رزرو
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            aria-label="منو"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100 pt-3 space-y-1">
            <Link href="/" className="block py-2.5 px-3 rounded-lg hover:bg-slate-50" onClick={() => setMenuOpen(false)}>صفحه اصلی</Link>
            <Link href="/about" className="block py-2.5 px-3 rounded-lg hover:bg-slate-50" onClick={() => setMenuOpen(false)}>درباره معلم</Link>
            <Link href="/services" className="block py-2.5 px-3 rounded-lg hover:bg-slate-50" onClick={() => setMenuOpen(false)}>خدمات</Link>
            <Link href="/packages" className="block py-2.5 px-3 rounded-lg hover:bg-slate-50" onClick={() => setMenuOpen(false)}>پکیج‌ها</Link>
            <Link href="/contact" className="block py-2.5 px-3 rounded-lg hover:bg-slate-50" onClick={() => setMenuOpen(false)}>تماس با ما</Link>
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 py-2.5 px-3 text-primary font-semibold">تماس: {PHONE}</a>
            <Link href="/register" className="block text-center bg-primary text-white py-2.5 rounded-lg font-medium mt-2" onClick={() => setMenuOpen(false)}>
              ثبت‌نام / رزرو کلاس
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
