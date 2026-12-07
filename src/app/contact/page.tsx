import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PHONE = "09123456789";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">تماس با ما</h1>
          <p className="text-slate-600 mb-8">برای هماهنگی کلاس یا هر سوالی، با ما در تماس باشید.</p>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-6">
            <div>
              <p className="text-sm text-slate-500 mb-2">شماره تماس</p>
              <a href={`tel:${PHONE}`} className="text-2xl font-bold text-primary hover:underline">
                {PHONE}
              </a>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-2">محدوده فعالیت</p>
              <p className="font-medium">شادآباد و محله‌های اطراف، منطقه ۱۸ تهران</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-2">نحوه برگزاری</p>
              <p className="font-medium">تدریس حضوری در منزل معلم</p>
            </div>
          </div>

          <p className="mt-8 text-sm text-slate-500">
            ترجیحاً از طریق تماس تلفنی یا واتساپ پیام دهید. پس از هماهنگی اولین جلسه، لینک سایت برای ثبت‌نام و رزروهای بعدی ارسال می‌شود.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
