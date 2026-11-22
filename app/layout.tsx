
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAMIX | آتلیه عکاسی و فیلم‌برداری",
  description:
    "HAMIX؛ ثبت هنری لحظه‌های خاص زندگی شما با عکاسی حرفه‌ای عروسی، پرتره، فرمالیته و فشن.",
  applicationName: "HAMIX Studio",
  keywords: [
    "HAMIX",
    "آتلیه عکاسی",
    "عکاسی عروسی",
    "عکاسی پرتره",
    "عکاسی فرمالیته",
    "عکاسی مدلینگ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
