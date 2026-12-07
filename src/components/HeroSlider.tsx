"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const slides = [
  {
    id: 1,
    title: "یادینو را به صفحه اصلی گوشی اضافه کنید!",
    text: "برای دسترسی سریع و همیشه جلوی چشم بودن، سایت را مثل اپلیکیشن به صفحه اصلی گوشی خود اضافه کنید. آموزش تصویری داخل سایت موجود است.",
    button: "چطور اضافه کنم؟",
    href: "#add-to-home",
    bg: "from-primary to-primary-light",
  },
  {
    id: 2,
    title: "دوستت رو دعوت کن، هدیه بگیر!",
    text: "دوستان و آشنایانت رو معرفی کن و پس از ثبت‌نام و برگزاری اولین کلاس آن‌ها، اعتبار هدیه دریافت کن.",
    button: "دریافت کد دعوت",
    href: "/referral",
    bg: "from-accent-dark to-accent",
  },
  {
    id: 3,
    title: "اولین رزروت رو با تخفیف انجام بده!",
    text: "اگر برای اولین بار از طریق سایت کلاس رزرو می‌کنی، از تخفیف ویژه رزرو اول استفاده کن.",
    button: "رزرو کلاس",
    href: "/register",
    bg: "from-emerald-700 to-success",
  },
  {
    id: 4,
    title: "برای پیشرفت تحصیلی برنامه داشته باش!",
    text: "پکیج ماهانه متناسب با پایه، درس و برنامه زمانی فرزندت بساز.",
    button: "مشاهده پکیج‌ها",
    href: "/packages",
    bg: "from-indigo-700 to-indigo-500",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => setCurrent(index);
  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent((p) => (p + 1) % slides.length);

  const slide = slides[current];

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg">
      <div className={`bg-gradient-to-l ${slide.bg} text-white px-6 py-8 md:px-10 md:py-10 transition-all duration-500`}>
        <div className="max-w-3xl mx-auto text-center md:text-right">
          <h2 className="text-xl md:text-2xl font-bold mb-3 leading-snug">{slide.title}</h2>
          <p className="text-white/90 text-sm md:text-base mb-5 leading-relaxed max-w-xl mx-auto md:mx-0">{slide.text}</p>
          <Link
            href={slide.href}
            className="inline-block bg-white text-slate-800 font-semibold px-6 py-2.5 rounded-lg text-sm hover:bg-slate-100 transition shadow"
          >
            {slide.button}
          </Link>
        </div>
      </div>

      <button onClick={prev} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-9 h-9 rounded-full flex items-center justify-center transition" aria-label="قبلی">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
      <button onClick={next} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-9 h-9 rounded-full flex items-center justify-center transition" aria-label="بعدی">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} className={`w-2.5 h-2.5 rounded-full transition ${i === current ? "bg-white" : "bg-white/40"}`} aria-label={`اسلاید ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
