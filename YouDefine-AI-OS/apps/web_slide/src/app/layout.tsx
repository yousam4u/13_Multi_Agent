import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Serif_Display, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Latin numerals only (giant year, page and step numbers). Korean text stays Pretendard. */
const figure = DM_Serif_Display({
  variable: "--font-figure",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "You쌤융합교육원",
    template: "%s · You쌤융합교육원",
  },
  applicationName: "You쌤융합교육원 by YouDefine",
  icons: { icon: "/brand/youdefine-symbol.png", apple: "/brand/youdefine-symbol.png" },
  description: "You쌤 유희진의 강의 슬라이드. 카드뉴스로 강좌를 고르고, 학생 화면을 실시간으로 맞춥니다.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className={`${mono.variable} ${figure.variable} h-full antialiased`}>
      <head>
        <link
          rel="preload"
          href="/fonts/PretendardVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full">
        <TooltipProvider>
          {children}
          <Toaster position="top-center" richColors />
        </TooltipProvider>
      </body>
    </html>
  );
}
