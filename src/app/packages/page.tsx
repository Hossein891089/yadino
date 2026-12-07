"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

const HOURLY_RATE = 250000; // تومان

export default function PackagesPage() {
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const [sessionsPerWeek, setSessionsPerWeek] = useState(2);
  const [duration, setDuration] = useState(1.5); // ساعت
  const [weeks, setWeeks] = useState(4);

  const totalHours = sessionsPerWeek * duration * weeks;
  const totalPrice = totalHours * HOURLY_RATE;

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-primary mb-3">پکیج ماهانه</h1>
            <p className="text-slate-600">پکیج را متناسب با نیاز فرزندتان شخصی‌سازی کنید</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">پایه تحصیلی</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="">انتخاب کنید</option>
                  <option value="elementary">ابتدایی</option>
                  <option value="middle">متوسطه اول</option>
                  <option value="high">متوسطه دوم</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">درس</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="مثلاً ریاضی، علوم، فیزیک..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">تعداد جلسات در هفته</label>
                <select
                  value={sessionsPerWeek}
                  onChange={(e) => setSessionsPerWeek(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value={1}>۱ جلسه</option>
                  <option value={2}>۲ جلسه</option>
                  <option value={3}>۳ جلسه</option>
                  <option value={4}>۴ جلسه</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">مدت هر جلسه (ساعت)</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value={1}>۱ ساعت</option>
                  <option value={1.5}>۱.۵ ساعت</option>
                  <option value={2}>۲ ساعت</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">مدت پکیج (هفته)</label>
                <select
                  value={weeks}
                  onChange={(e) => setWeeks(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value={4}>۴ هفته (یک ماه)</option>
                  <option value={8}>۸ هفته (دو ماه)</option>
                  <option value={12}>۱۲ هفته (سه ماه)</option>
                </select>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-600 text-sm">مجموع ساعات</span>
                <span className="font-bold text-primary">{totalHours.toLocaleString("fa-IR")} ساعت</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">قیمت تقریبی</span>
                <span className="text-xl font-bold text-primary">
                  {totalPrice.toLocaleString("fa-IR")} تومان
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                قیمت نهایی پس از هماهنگی و تأیید قابل تنظیم است. نرخ پایه: ۲۵۰٬۰۰۰ تومان در ساعت.
              </p>
            </div>

            <Link
              href="/register"
              className="block w-full text-center bg-primary text-white font-semibold py-3.5 rounded-xl hover:bg-primary-light transition"
            >
              ادامه و ثبت‌نام
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
