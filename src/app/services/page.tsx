import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-primary mb-3">خدمات آموزشی</h1>
            <p className="text-slate-600">آموزش خصوصی متناسب با نیاز و سطح هر دانش‌آموز</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-primary mb-3">تدریس خصوصی</h2>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                انتخاب پایه تحصیلی و درس مورد نظر، تعیین مدت جلسه و رزرو زمان دلخواه. آموزش یک‌به‌یک با تمرکز روی نقاط ضعف دانش‌آموز.
              </p>
              <ul className="text-sm text-slate-600 space-y-1 mb-5 list-disc list-inside">
                <li>مقاطع ابتدایی، متوسطه اول و دوم</li>
                <li>قیمت پایه: ۲۵۰ هزار تومان در ساعت</li>
                <li>امکان رزرو تک‌جلسه‌ای</li>
              </ul>
              <Link href="/register" className="inline-block text-sm font-semibold text-primary hover:underline">
                رزرو کلاس →
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative">
              <span className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">محبوب</span>
              <h2 className="text-xl font-bold text-primary mb-3">پکیج ماهانه</h2>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                پکیج قابل شخصی‌سازی: پایه، درس یا درس‌ها، تعداد جلسات هفتگی، مدت هر جلسه و زمان‌های ترجیحی. قیمت بر اساس مجموع ساعات محاسبه می‌شود.
              </p>
              <ul className="text-sm text-slate-600 space-y-1 mb-5 list-disc list-inside">
                <li>افزایش تداوم و کاهش لغو</li>
                <li>برنامه‌ریزی منظم‌تر</li>
                <li>مناسب خانواده‌ها</li>
              </ul>
              <Link href="/packages" className="inline-block text-sm font-semibold text-primary hover:underline">
                ساخت پکیج →
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-primary mb-3">آمادگی امتحانات</h2>
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                دوره‌های کوتاه‌مدت برای مرور مباحث، رفع اشکال، حل نمونه سؤال و آمادگی هدفمند قبل از امتحانات مدرسه.
              </p>
              <ul className="text-sm text-slate-600 space-y-1 mb-5 list-disc list-inside">
                <li>متناسب با تاریخ امتحان</li>
                <li>تعداد جلسات قابل تنظیم</li>
                <li>تمرکز روی نتیجه</li>
              </ul>
              <Link href="/exam" className="inline-block text-sm font-semibold text-primary hover:underline">
                مشاهده دوره‌ها →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
