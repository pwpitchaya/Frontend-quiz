import "./globals.css";
import React from "react";
import Header from "../components/Header";
import { AuthProvider } from "../components/AuthProvider";

export const metadata = {
  title: "CIS Community",
  description: "คอมมิวนิตี้ของสาขาวิทยาการคอมพิวเตอร์และสารสนเทศ คณะสหวิทยาการ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="bg-gray-950 text-gray-100 antialiased">
        <AuthProvider>
          <div className="relative min-h-screen">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute left-[-20%] top-[-18%] h-80 w-80 rounded-full bg-yellow-400/25 blur-[120px] md:h-[26rem] md:w-[26rem]" />
              <div className="absolute right-[-25%] bottom-[-30%] h-[28rem] w-[28rem] rounded-full bg-yellow-500/15 blur-[140px]" />
              <div className="absolute left-1/2 top-[30%] h-72 w-72 -translate-x-1/2 rounded-full bg-gray-800/30 blur-[140px]" />
            </div>
            <Header />
            <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">{children}</main>
            <footer className="border-t border-gray-800/60 bg-gray-950/80 py-8 text-center text-xs text-gray-500">
              © {new Date().getFullYear()} CIS Community — สาขาวิทยาการคอมพิวเตอร์และสารสนเทศ คณะสหวิทยาการ
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
