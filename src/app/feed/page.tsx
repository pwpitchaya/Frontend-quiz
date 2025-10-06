"use client";
import React from "react";
import Link from "next/link";
import { Guard } from "../../components/AuthProvider";
import { api, apiFetch } from "../../lib/api";
import { StatusCard } from "../../components/Status";

type StatusFeedItem = {
  id?: string | number;
  _id?: string;
};

export default function FeedPage() {
  const [items, setItems] = React.useState<StatusFeedItem[] | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data: any = await apiFetch(api.statuses);
      const list = data?.data ?? data ?? [];
      setItems(Array.isArray(list) ? list : []);
    } catch (err: any) {
      setError(err?.message ?? "เกิดข้อผิดพลาดในการดึงข้อมูลฟีด");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  return (
    <Guard>
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-[2.5rem] border border-gray-800 bg-gray-900/80 p-6 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-[-12%] top-[-20%] h-60 w-60 rounded-full bg-yellow-400/15 blur-[110px] sm:h-72 sm:w-72" />
            <div className="absolute right-[-15%] bottom-[-25%] h-72 w-72 rounded-full bg-yellow-500/15 blur-[130px]" />
          </div>
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold text-gray-100">ฟีดกลาง CIS Community</h1>
              <p className="text-sm text-gray-400">
                ส่องกิจกรรม โปรเจกต์ และแรงบันดาลใจจากเพื่อนร่วมสาขาวิทยาการคอมพิวเตอร์และสารสนเทศ
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={load}
                className="inline-flex items-center gap-2 rounded-2xl border border-gray-700 px-4 py-2 text-sm font-medium text-gray-200 transition hover:bg-gray-900/70 disabled:cursor-not-allowed"
                disabled={loading}
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path
                    d="M4.167 10a5.833 5.833 0 1110.665 3.25M15.833 10H18m-8 6.667V18m0-16v1.333M4.167 10H2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {loading ? "กำลังรีเฟรช" : "รีเฟรช"}
              </button>
              <Link
                href="/compose"
                className="inline-flex items-center gap-2 rounded-2xl bg-yellow-300 px-4 py-2 text-sm font-semibold text-gray-900 shadow-[0_10px_30px_-15px_rgba(250,204,21,0.7)] transition hover:brightness-105"
              >
                + สร้างโพสต์ใหม่
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="rounded-2xl border border-amber-400/50 bg-amber-400/10 p-4 text-sm font-medium text-amber-100">
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="animate-pulse rounded-3xl border border-gray-800 bg-gray-900/70 p-5">
                <div className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-full bg-gray-800" />
                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-1/3 rounded bg-gray-800" />
                    <div className="h-3 w-1/4 rounded bg-gray-800/70" />
                    <div className="h-3 w-full rounded bg-gray-800/70" />
                    <div className="h-3 w-4/5 rounded bg-gray-800/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && items && items.length === 0 && !error && (
          <div className="rounded-3xl border border-dashed border-gray-700 bg-gray-900/60 p-10 text-center text-sm text-gray-400">
            ยังไม่มีโพสต์ใหม่ในตอนนี้ ลองเป็นคนแรกที่แชร์เรื่องราวของคุณ!
          </div>
        )}

        {!loading && items && items.length > 0 && (
          <div className="space-y-4">
            {items.map((item: any) => (
              <StatusCard key={item.id || item._id} item={item} reload={load} />
            ))}
          </div>
        )}
      </div>
    </Guard>
  );
}
