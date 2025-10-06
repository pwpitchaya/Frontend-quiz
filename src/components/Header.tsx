"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

const NAV_ITEMS = [
  { href: "/feed", label: "ฟีดกลาง", description: "ติดตามเรื่องราวล่าสุด" },
  { href: "/compose", label: "สร้างโพสต์", description: "แบ่งปันแรงบันดาลใจ" },
  { href: "/members", label: "รายชื่อชุมชน", description: "ค้นหาเพื่อนร่วมสาขา" },
] as const;

export default function Header() {
  const { user, setUser } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const initials = React.useMemo(() => {
    const base = (user?.name || user?.email || "").trim();
    return base ? base[0]?.toUpperCase() : "?";
  }, [user]);

  const handleLogout = React.useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  }, [router, setUser]);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-800/60 bg-gray-950/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="font-semibold text-lg tracking-wide text-yellow-300">
            CIS Community
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            {user ? (
              <button
                onClick={handleLogout}
                className="rounded-xl border border-gray-700 px-3 py-1.5 text-sm font-medium text-gray-200 transition hover:bg-gray-900/80"
              >
                ออกจากระบบ
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded-xl border border-yellow-300/60 bg-yellow-300/10 px-3 py-1.5 text-sm font-semibold text-yellow-200 transition hover:bg-yellow-300/20"
              >
                เข้าสู่ระบบ
              </Link>
            )}
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative rounded-2xl border px-4 py-2 transition ${
                  isActive
                    ? "border-yellow-300/70 bg-yellow-300/10 text-yellow-200 shadow-[0_0_25px_rgba(250,204,21,0.15)]"
                    : "border-transparent text-gray-400 hover:border-gray-700 hover:bg-gray-900/70 hover:text-gray-200"
                }`}
              >
                <div className="font-medium">{item.label}</div>
                <div className="hidden text-[12px] text-gray-500 group-hover:text-gray-300 sm:block">
                  {item.description}
                </div>
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="flex items-center gap-3 rounded-full border border-gray-800 bg-gray-900/70 px-3 py-1.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-300 text-base font-semibold text-gray-900">
                  {initials}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-gray-100">{user?.name || "สมาชิก CIS"}</div>
                  <div className="text-xs text-gray-500">{user?.email}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-xl border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:bg-gray-900/80"
              >
                ออกจากระบบ
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-2xl border border-yellow-300/70 bg-yellow-300/10 px-5 py-2 text-sm font-semibold text-yellow-200 transition hover:bg-yellow-300/20"
            >
              เข้าสู่ระบบ
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
