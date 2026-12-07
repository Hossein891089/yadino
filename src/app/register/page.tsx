"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

const PHONE = "09123456789";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    studentName: "",
    grade: "",
    subject: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // در نسخه نهایی این اطلاعات به سرور ارسال می‌شود
    // فعلاً پیام موفقیت نشان می‌دهیم
    setStep(3);
  };

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">ثبت‌نام و رزرو</h1>
            <p className="text-slate-600 text-sm">اطلاعات را وارد کنید تا با شما تماس بگیریم</p>
          </div>

          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">
                دو مسیر وجود دارد:
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => setStep(2)}
                  className="w-full text-right bg-primary text-white font-semibold py-3.5 px-5 rounded-xl hover:bg-primary-light transition"
                >
                  ثبت‌نام مستقیم از سایت
                </button>
                <a
                  href={`tel:${PHONE}`}
                  className="block w-full text-right border-2 border-primary text-primary font-semibold py-3.5 px-5 rounded-xl hover:bg-primary/5 transition"
                >
                  تماس تلفنی اول → {PHONE}
                </a>
              </div>
              <p className="text-xs text-slate-500">
                در مسیر تلفنی، اولین جلسه هماهنگ می‌شود و سپس لینک سایت برای ثبت‌نام و رزروهای بعدی ارسال می‌گردد.
              </p>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">نام والدین</label>
                <input
                  name="parentName"
                  required
                  value={form.parentName}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">شماره تماس</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="09xxxxxxxxx"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">نام دانش‌آموز</label>
                <input
                  name="studentName"
                  required
                  value={form.studentName}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">پایه</label>
                  <select
                    name="grade"
                    required
                    value={form.grade}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">انتخاب</option>
                    <option value="elementary">ابتدایی</option>
                    <option value="middle">متوسطه اول</option>
                    <option value="high">متوسطه دوم</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">درس</label>
                  <input
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="ریاضی، علوم..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">توضیحات (اختیاری)</label>
                <textarea
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="مشکلات یادگیری، زمان‌های ترجیحی و ..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-semibold py-3.5 rounded-xl hover:bg-primary-light transition"
              >
                ارسال درخواست
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-slate-500 hover:text-slate-700"
              >
                بازگشت
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-primary">درخواست شما ثبت شد</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                در اسرع وقت با شما تماس گرفته می‌شود. می‌توانید مستقیماً هم با شماره زیر تماس بگیرید.
              </p>
              <a href={`tel:${PHONE}`} className="inline-block text-primary font-bold text-lg hover:underline">
                {PHONE}
              </a>
              <div className="pt-4">
                <Link href="/" className="text-sm text-slate-500 hover:text-primary">
                  بازگشت به صفحه اصلی
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
