import Image from "next/image";
import Link from "next/link";

const PHONE = "09123456789";

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Image
              src="/logo.png"
              alt="یادینو"
              width={140}
              height={48}
              className="h-12 w-auto object-contain brightness-0 invert mb-4"
            />
            <p className="text-slate-200 text-sm leading-relaxed">
              یادگیری آسان، پیشرفت ماندگار
              <br />
              تدریس خصوصی حرفه‌ای با ۱۵ سال سابقه در شادآباد و منطقه ۱۸ تهران
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-slate-200">
              <li><Link href="/about" className="hover:text-accent transition">درباره معلم</Link></li>
              <li><Link href="/services" className="hover:text-accent transition">خدمات آموزشی</Link></li>
              <li><Link href="/packages" className="hover:text-accent transition">پکیج‌های ماهانه</Link></li>
              <li><Link href="/exam" className="hover:text-accent transition">آمادگی امتحانات</Link></li>
              <li><Link href="/terms" className="hover:text-accent transition">قوانین و شرایط</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">تماس با ما</h3>
            <div className="space-y-3 text-sm">
              <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-accent transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {PHONE}
              </a>
              <p className="text-slate-300">محدوده: شادآباد و محله‌های اطراف، منطقه ۱۸ تهران</p>
              <p className="text-slate-300">تدریس حضوری در منزل معلم</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-slate-300">
          © {new Date().getFullYear()} یادینو — تمامی حقوق محفوظ است
        </div>
      </div>
    </footer>
  );
}
