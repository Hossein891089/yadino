import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import AddToHome from "@/components/AddToHome";

const PHONE = "09123456789";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 to-white py-10 md:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1 text-center md:text-right">
                <h1 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight mb-4">
                  یادگیری آسان،
                  <br />
                  <span className="text-accent-dark">پیشرفت ماندگار</span>
                </h1>
                <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6 max-w-lg mx-auto md:mx-0">
                  تدریس خصوصی حرفه‌ای با <strong>۱۵ سال سابقه</strong> در شادآباد و منطقه ۱۸ تهران.
                  آموزش متناسب با سطح و نیاز هر دانش‌آموز، با ارتباط مستقیم و قابل اعتماد با والدین.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <Link href="/register" className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-light transition shadow-md text-center">
                    ثبت‌نام و رزرو کلاس
                  </Link>
                  <a href={`tel:${PHONE}`} className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    تماس: {PHONE}
                  </a>
                </div>
              </div>
              <div className="order-1 md:order-2 flex justify-center">
                <Image src="/logo.png" alt="یادینو - یادگیری آسان، پیشرفت ماندگار" width={320} height={180} className="w-64 md:w-80 h-auto drop-shadow-lg" priority />
              </div>
            </div>
          </div>
        </section>

        {/* Slider */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <HeroSlider />
        </section>

        {/* About preview */}
        <section className="py-12 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">درباره معلم</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">تجربه، تخصص و تعهد؛ سه اصل اساسی یادینو</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">۱۵</span>
                </div>
                <h3 className="font-bold text-lg mb-2">سال سابقه تدریس</h3>
                <p className="text-slate-600 text-sm">تجربه آموزش دانش‌آموزان ابتدایی، متوسطه اول و متوسطه دوم</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-accent-dark">رتبه ۶۰۰</span>
                </div>
                <h3 className="font-bold text-lg mb-2">رتبه کنکور</h3>
                <p className="text-slate-600 text-sm">کارشناسی مهندسی عمران از دانشگاه تهران</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <div className="w-14 h-14 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">محلی و در دسترس</h3>
                <p className="text-slate-600 text-sm">شادآباد و محله‌های اطراف، منطقه ۱۸ تهران</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                مشاهده جزئیات بیشتر
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">خدمات آموزشی</h2>
              <p className="text-slate-500">آموزش خصوصی متناسب با نیاز هر دانش‌آموز</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">تدریس خصوصی</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">انتخاب پایه و درس، رزرو زمان دلخواه و آموزش یک‌به‌یک متناسب با سطح دانش‌آموز.</p>
                <p className="text-primary font-bold text-sm mb-4">از ۲۵۰٬۰۰۰ تومان / ساعت</p>
                <Link href="/services/private" className="text-sm font-semibold text-primary hover:underline">جزئیات و رزرو →</Link>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition relative">
                <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">محبوب</span>
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">پکیج ماهانه</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">پکیج شخصی‌سازی‌شده بر اساس پایه، درس، تعداد جلسات هفتگی و مدت هر جلسه.</p>
                <p className="text-primary font-bold text-sm mb-4">قیمت بر اساس ساعات انتخابی</p>
                <Link href="/packages" className="text-sm font-semibold text-primary hover:underline">ساخت پکیج →</Link>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">آمادگی امتحانات</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">مرور مباحث، رفع اشکال، حل نمونه سؤال و آمادگی هدفمند برای امتحانات مدرسه.</p>
                <p className="text-primary font-bold text-sm mb-4">دوره‌های کوتاه‌مدت</p>
                <Link href="/exam" className="text-sm font-semibold text-primary hover:underline">مشاهده دوره‌ها →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Add to Home Card */}
        <section id="add-to-home" className="py-10 bg-white">
          <div className="max-w-2xl mx-auto px-4">
            <AddToHome variant="card" />
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 bg-primary text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">آماده‌اید وضعیت تحصیلی فرزندتان را بهبود دهید؟</h2>
            <p className="text-white/80 mb-8 leading-relaxed">همین حالا تماس بگیرید یا از طریق سایت ثبت‌نام کنید. اولین جلسه را هماهنگ می‌کنیم.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${PHONE}`} className="bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-slate-100 transition shadow-lg">
                تماس مستقیم: {PHONE}
              </a>
              <Link href="/register" className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition">
                ثبت‌نام آنلاین
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Sticky Add to Home banner */}
      <AddToHome variant="banner" />
    </>
  );
}
