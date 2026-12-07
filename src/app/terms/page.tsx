import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-primary mb-6">قوانین و شرایط</h1>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-5 text-slate-700 text-sm leading-relaxed">
            <section>
              <h2 className="font-bold text-primary text-base mb-2">لغو و جابه‌جایی کلاس</h2>
              <p>والدین باید حداقل ۲۴ ساعت قبل از کلاس، لغو یا جابه‌جایی را اطلاع دهند. در غیر این صورت ممکن است جلسه محاسبه شود.</p>
            </section>
            <section>
              <h2 className="font-bold text-primary text-base mb-2">پرداخت</h2>
              <p>پرداخت فقط به صورت کارت‌به‌کارت انجام می‌شود. پس از انتقال، تصویر رسید باید در سایت بارگذاری شود تا رزرو تأیید گردد.</p>
            </section>
            <section>
              <h2 className="font-bold text-primary text-base mb-2">پکیج‌ها</h2>
              <p>پکیج‌ها دارای اعتبار زمانی مشخص هستند. جزئیات انقضا و شرایط استفاده در زمان خرید اعلام می‌شود.</p>
            </section>
            <section>
              <h2 className="font-bold text-primary text-base mb-2">حریم خصوصی</h2>
              <p>اطلاعات والدین و دانش‌آموزان محرمانه نگهداری می‌شود و در اختیار شخص ثالث قرار نمی‌گیرد.</p>
            </section>
            <p className="text-xs text-slate-500 pt-4">
              این قوانین ممکن است به‌روزرسانی شوند. نسخه نهایی پس از راه‌اندازی کامل سیستم اعلام خواهد شد.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
