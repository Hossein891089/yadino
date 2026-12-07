"use client";

import { useState, useEffect } from "react";

export default function AddToHome({ variant = "banner" }: { variant?: "banner" | "card" | "inline" }) {
  const [show, setShow] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    if (isStandalone) return;

    const ua = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) setPlatform("ios");
    else if (/android/.test(ua)) setPlatform("android");

    const wasDismissed = localStorage.getItem("yadino-a2hs-dismissed");
    if (!wasDismissed) {
      setTimeout(() => setShow(true), 2500);
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    setDismissed(true);
    localStorage.setItem("yadino-a2hs-dismissed", "1");
  };

  if (!show || dismissed) return null;

  const content = (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-primary text-sm md:text-base">یادینو را به صفحه اصلی گوشی اضافه کنید</h3>
          <p className="text-slate-600 text-xs md:text-sm mt-1 leading-relaxed">
            برای دسترسی سریع‌تر و همیشه جلوی چشم بودن، سایت را مثل یک اپلیکیشن به صفحه اصلی گوشی خود اضافه کنید. دیگر نیازی به سرچ کردن نیست.
          </p>
        </div>
      </div>

      {/* Visual Guide */}
      <div className="bg-slate-50 rounded-xl p-3 text-xs md:text-sm space-y-2 border border-slate-100">
        {platform === "ios" ? (
          <>
            <p className="font-semibold text-slate-700">مراحل برای آیفون (Safari):</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>روی دکمه <strong>Share</strong> (مربع با فلش رو به بالا) در پایین صفحه بزنید</li>
              <li>گزینه <strong>«Add to Home Screen»</strong> یا «افزودن به صفحه اصلی» را انتخاب کنید</li>
              <li>روی <strong>Add</strong> بزنید</li>
            </ol>
          </>
        ) : platform === "android" ? (
          <>
            <p className="font-semibold text-slate-700">مراحل برای اندروید (Chrome):</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>روی منوی سه‌نقطه بالا سمت راست بزنید</li>
              <li>گزینه <strong>«Add to Home screen»</strong> یا «افزودن به صفحه اصلی» را انتخاب کنید</li>
              <li>روی <strong>Add</strong> یا «نصب» بزنید</li>
            </ol>
          </>
        ) : (
          <>
            <p className="font-semibold text-slate-700">چطور اضافه کنیم؟</p>
            <p className="text-slate-600">
              در مرورگر گوشی، از منوی مرورگر گزینه «افزودن به صفحه اصلی» یا «Add to Home Screen» را انتخاب کنید.
            </p>
          </>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={dismiss}
          className="flex-1 bg-primary text-white text-sm font-medium py-2.5 rounded-lg hover:bg-primary-light transition"
        >
          متوجه شدم
        </button>
        <button
          onClick={dismiss}
          className="px-4 text-slate-500 text-sm hover:text-slate-700"
        >
          بعداً
        </button>
      </div>
    </div>
  );

  if (variant === "banner") {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 p-3 md:p-4 bg-white border-t border-slate-200 shadow-2xl animate-in slide-in-from-bottom">
        <div className="max-w-lg mx-auto">{content}</div>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        {content}
      </div>
    );
  }

  // inline
  return <div className="my-4">{content}</div>;
}
