"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Guard } from "../../components/AuthProvider";
import { api, apiFetch } from "../../lib/api";

const MAX_LENGTH = 500;

export default function ComposePage() {
  const [content, setContent] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const router = useRouter();
  const remaining = MAX_LENGTH - content.length;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = content.trim();
    if (!value) {
      setError("กรุณาพิมพ์สิ่งที่อยากแชร์ให้กับชุมชนก่อนโพสต์");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      await apiFetch(api.statuses, {
        method: "POST",
        body: JSON.stringify({ content: value }),
      });
      setContent("");
      router.push("/feed");
    } catch (err: any) {
      setError(err?.message ?? "ไม่สามารถบันทึกโพสต์ได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Guard>
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <section className="rounded-[2.5rem] border border-gray-800 bg-gray-900/80 p-6 sm:p-8">
          <div className="mb-6 space-y-2">
            <h1 className="text-2xl font-semibold text-gray-100">สร้างโพสต์ใหม่ให้ CIS Community</h1>
            <p className="text-sm text-gray-400">
              เล่าเรื่องราว แบ่งปันผลงาน หรือประกาศกิจกรรมของสาขาวิทยาการคอมพิวเตอร์และสารสนเทศให้เพื่อน ๆ ได้รู้
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-3">
              <label htmlFor="content" className="flex items-center justify-between text-sm font-medium text-gray-300">
                เนื้อหาโพสต์ของคุณ
                <span className={`text-xs ${remaining < 0 ? "text-amber-300" : "text-gray-500"}`}>
                  เหลือ {remaining} อักขระ
                </span>
              </label>
              <textarea
                id="content"
                rows={6}
                maxLength={MAX_LENGTH + 100}
                className="w-full resize-none rounded-2xl border border-gray-700 bg-gray-950/60 px-4 py-3 text-sm text-gray-100 shadow-inner focus:border-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-300/20"
                placeholder="แชร์โปรเจกต์ล่าสุด ประสบการณ์ฝึกงาน ทริกการเรียน หรือเรื่องราวที่อยากบอกกับเพื่อน ๆ..."
                value={content}
                onChange={(event) => setContent(event.target.value)}
              />
            </div>
            {error && (
              <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm font-medium text-amber-100">
                {error}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/feed" className="text-sm font-medium text-gray-400 transition hover:text-yellow-200">
                ← กลับไปดูฟีด
              </Link>
              <button
                type="submit"
                disabled={busy || !content.trim() || remaining < 0}
                className="inline-flex items-center gap-2 rounded-2xl bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-[0_10px_30px_-15px_rgba(250,204,21,0.7)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-900/30 border-t-gray-900" />
                    กำลังเผยแพร่...
                  </>
                ) : (
                  "โพสต์เลย"
                )}
              </button>
            </div>
          </form>
        </section>
        <section className="rounded-[2.5rem] border border-yellow-300/30 bg-yellow-300/10 p-6 text-sm text-gray-900">
          <h2 className="mb-3 text-base font-semibold text-gray-900">แนวทางการสร้างโพสต์ที่น่าสนใจ</h2>
          <ul className="space-y-2 pl-4">
            <li className="list-disc">
              ใช้โทนภาษาที่เป็นกันเอง พร้อมแทรกบริบทให้เพื่อน ๆ เข้าใจง่าย
            </li>
            <li className="list-disc">
              ระบุคอร์ส กิจกรรม หรือแหล่งเรียนรู้ที่เกี่ยวข้องเพื่อให้เพื่อนตามต่อได้สะดวก
            </li>
            <li className="list-disc">
              หากมีสื่อประกอบ แนะนำให้แนบลิงก์หรือโค้ดตัวอย่างเพื่อให้เกิดการแลกเปลี่ยนที่ต่อยอดได้
            </li>
          </ul>
        </section>
      </div>
    </Guard>
  );
}
