import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-primary mb-6">درباره معلم</h1>
          
          <div className="prose prose-slate max-w-none space-y-6 text-slate-700 leading-relaxed">
            <p>
              یادینو حاصل بیش از <strong>۱۵ سال تجربه تدریس خصوصی</strong> است. هدف ما تبدیل فعالیت آموزشی به یک کسب‌وکار منظم، قابل اعتماد و محلی در منطقه شادآباد و منطقه ۱۸ تهران است.
            </p>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
              <h2 className="text-xl font-bold text-primary">سوابق و تخصص</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li>۱۵ سال سابقه تدریس خصوصی</li>
                <li>کارشناسی مهندسی عمران از دانشگاه تهران</li>
                <li>رتبه ۶۰۰ کنکور سراسری</li>
                <li>تجربه آموزش در مقاطع ابتدایی، متوسطه اول و متوسطه دوم</li>
                <li>توانایی تدریس دروس متناسب با پایه تحصیلی دانش‌آموز</li>
              </ul>
            </div>

            <p>
              کلاس‌ها در منزل معلم برگزار می‌شود و ارتباط مستقیم و مستمر با والدین یکی از اصول اصلی کار ماست. تمرکز ما روی پیشرفت واقعی دانش‌آموز و ایجاد تجربه‌ای ساده و منظم برای خانواده‌هاست.
            </p>

            <div className="pt-4">
              <Link href="/register" className="inline-block bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-light transition">
                ثبت‌نام و رزرو کلاس
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
