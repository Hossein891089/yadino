import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ExamPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-primary mb-3">آمادگی امتحانات</h1>
            <p className="text-slate-600">مرور، رفع اشکال و آمادگی هدفمند قبل از امتحانات</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-6">
            <p className="text-slate-700 leading-relaxed">
              دوره‌های آمادگی امتحانات به صورت کوتاه‌مدت و متناسب با تاریخ امتحان دانش‌آموز طراحی می‌شوند. شامل مرور مباحث اصلی، رفع اشکال، حل نمونه سؤال و تمرین‌های هدفمند است.
            </p>

            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>انتخاب پایه و درس</li>
              <li>تعیین تعداد جلسات مورد نیاز</li>
              <li>تنظیم مدت هر جلسه</li>
              <li>قیمت بر اساس مجموع ساعات محاسبه می‌شود</li>
            </ul>

            <div className="pt-4">
              <Link
                href="/register"
                className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-light transition"
              >
                درخواست آمادگی امتحان
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
