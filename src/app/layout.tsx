import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "یادینو | یادگیری آسان، پیشرفت ماندگار",
  description:
    "تدریس خصوصی حرفه‌ای با ۱۵ سال سابقه در شادآباد و منطقه ۱۸ تهران. آموزش متناسب با نیاز هر دانش‌آموز.",
  keywords: "یادینو, تدریس خصوصی, شادآباد, آموزش خصوصی, معلم باتجربه, منطقه ۱۸",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "یادینو",
  },
  formatDetection: {
    telephone: true,
  },
  openGraph: {
    title: "یادینو | یادگیری آسان، پیشرفت ماندگار",
    description: "تدریس خصوصی حرفه‌ای در شادآباد و منطقه ۱۸ تهران",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full`}>
      <head>
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-slate-50 text-slate-800">
        {children}
      </body>
    </html>
  );
}
