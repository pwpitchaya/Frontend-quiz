"use client";
import React from "react";
import { Guard } from "../../components/AuthProvider";
import { api, apiFetch } from "../../lib/api";

type Student = {
  id?: string | number;
  student_id?: string | number;
  student_code?: string;
  name_th?: string;
  full_name?: string;
  name?: string;
  year?: string | number;
};

export default function MembersPage() {
  const [year, setYear] = React.useState("");
  const [students, setStudents] = React.useState<Student[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = year.trim();
    if (!value) {
      setError("กรุณากรอกรหัสปีการศึกษาที่ต้องการค้นหา");
      setStudents(null);
      return;
    }

    setLoading(true);
    setError(null);
    setStudents(null);
    try {
      const response: any = await apiFetch(api.studentsByYear(value));
      const data = response?.data ?? response ?? [];
      setStudents(Array.isArray(data) ? (data as Student[]) : []);
    } catch (err: any) {
      setError(err?.message ?? "ไม่สามารถค้นหารายชื่อได้ในขณะนี้");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const renderCard = (student: Student) => {
    const displayName = student.name_th || student.full_name || student.name || "ไม่ทราบชื่อ";
    const studentCode = student.student_code || student.student_id || "-";
    const initial = (displayName.trim().match(/^[^\s]/)?.[0] ?? "?").toUpperCase();

    return (
      <div key={student.id || student.student_id || student.student_code} className="rounded-2xl border border-gray-800 bg-gray-900/70 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-300 text-lg font-semibold text-gray-900">
            {initial}
          </div>
          <div>
            <p className="font-medium text-gray-100">{displayName}</p>
            <p className="text-xs text-gray-400">รหัสนักศึกษา {studentCode}</p>
            <p className="text-xs text-gray-500">ชั้นปี {year}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Guard>
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <section className="rounded-[2.5rem] border border-gray-800 bg-gray-900/80 p-6 sm:p-8">
          <div className="mb-6 space-y-2">
            <h1 className="text-2xl font-semibold text-gray-100">รายชื่อเพื่อนร่วมสาขา CIS Community</h1>
            <p className="text-sm text-gray-400">
              ค้นหารายชื่อเพื่อนจากสาขาวิทยาการคอมพิวเตอร์และสารสนเทศ คณะสหวิทยาการ ด้วยการระบุรหัสปีการศึกษา (ตัวอย่าง 2566 หรือ 2023)
            </p>
          </div>
          <form onSubmit={handleSearch} className="grid gap-4 sm:grid-cols-[2fr_auto]">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300" htmlFor="year">
                ปีที่ต้องการค้นหา
              </label>
              <input
                id="year"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className="w-full rounded-2xl border border-gray-700 bg-gray-950/60 px-4 py-3 text-sm text-gray-100 shadow-inner focus:border-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-300/20"
                placeholder="เช่น 2566 หรือ 2023"
                inputMode="numeric"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-2xl bg-yellow-300 px-5 py-3 text-sm font-semibold text-gray-900 shadow-[0_10px_30px_-15px_rgba(250,204,21,0.7)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={loading}
              >
                {loading ? "กำลังค้นหา..." : "ค้นหารายชื่อ"}
              </button>
            </div>
          </form>
          {error && (
            <div className="mt-4 rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-3 text-sm font-medium text-amber-100">
              {error}
            </div>
          )}
        </section>

        <section className="space-y-3">
          {loading && (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse rounded-2xl border border-gray-800 bg-gray-900/70 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gray-800" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 w-1/2 rounded bg-gray-800" />
                      <div className="h-3 w-1/3 rounded bg-gray-800/70" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && !students && (
            <div className="rounded-3xl border border-dashed border-gray-700 bg-gray-900/60 p-10 text-center text-sm text-gray-400">
              ระบุปีการศึกษาเพื่อดูรายชื่อเพื่อนร่วมชั้นและสร้างคอนเนกชันใหม่ ๆ
            </div>
          )}

          {!loading && students && students.length === 0 && !error && (
            <div className="rounded-3xl border border-amber-400/40 bg-amber-400/10 p-10 text-center text-sm font-medium text-amber-100">
              ไม่พบข้อมูลของปีการศึกษานี้ ลองตรวจสอบอีกครั้งหรือสอบถามเจ้าหน้าที่ที่เกี่ยวข้อง
            </div>
          )}

          {!loading && students && students.length > 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              {students.map(renderCard)}
            </div>
          )}
        </section>
      </div>
    </Guard>
  );
}
