"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { api, apiFetch } from "../../lib/api";
import { useAuth } from "../../components/AuthProvider";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;
const REMEMBER_EMAIL_KEY = "cis-kku-remember-email";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberEmail, setRememberEmail] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [touched, setTouched] = React.useState<{ email: boolean; password: boolean }>({
    email: false,
    password: false,
  });

  const router = useRouter();
  const { setUser } = useAuth();

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const savedEmail = window.localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberEmail(true);
    }
  }, []);

  const trimmedEmail = email.trim();

  const emailError =
    touched.email && !trimmedEmail
      ? "โปรดกรอกอีเมลของคุณ"
      : touched.email && !EMAIL_PATTERN.test(trimmedEmail)
      ? "รูปแบบอีเมลไม่ถูกต้อง"
      : "";

  const passwordError =
    touched.password && !password
      ? "โปรดกรอกรหัสผ่าน"
      : touched.password && password.length < MIN_PASSWORD_LENGTH
      ? `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`
      : "";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ email: true, password: true });

    const cleanedEmail = trimmedEmail;
    if (!cleanedEmail || !EMAIL_PATTERN.test(cleanedEmail)) {
      setError("กรุณากรอกอีเมลให้ถูกต้อง");
      return;
    }
    if (!password || password.length < MIN_PASSWORD_LENGTH) {
      setError(`กรุณากรอกรหัสผ่านให้ครบถ้วน (อย่างน้อย ${MIN_PASSWORD_LENGTH} ตัว)`);
      return;
    }

    setError(null);
    setBusy(true);

    try {
      const response: any = await apiFetch(api.login, {
        method: "POST",
        body: JSON.stringify({ email: cleanedEmail, password }),
        skipAuth: true,
      });

      const token = response?.token || response?.accessToken || response?.access_token;
      if (!token) {
        throw new Error("ไม่พบข้อมูลการยืนยันตัวตนจากระบบ");
      }

      if (typeof window !== "undefined") {
        window.localStorage.setItem("token", token);
        if (rememberEmail) {
          window.localStorage.setItem(REMEMBER_EMAIL_KEY, cleanedEmail);
        } else {
          window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      }

      const profile = await apiFetch(api.me);
      setUser(profile);
      router.push("/feed");
    } catch (err: any) {
      setError(err?.message ?? "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    } finally {
      setBusy(false);
    }
  }

  function handleRememberChange(nextValue: boolean) {
    setRememberEmail(nextValue);
    if (!nextValue && typeof window !== "undefined") {
      window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
    }
  }

  return (
    <div className="relative py-12 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-[-18%] top-[-30%] h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl sm:h-[22rem] sm:w-[22rem]" />
        <div className="absolute right-[-12%] bottom-[-35%] h-96 w-96 rounded-full bg-gray-900/60 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      </div>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-gray-800/60 bg-gray-950/95 shadow-[0_30px_70px_-30px_rgba(17,24,39,0.75)] md:grid-cols-[1.05fr_0.95fr]">
          <section className="relative flex flex-col gap-10 px-8 py-10 sm:px-12 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)] opacity-70"
            />
            <div className="relative z-10 space-y-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-gray-800/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
                  CIS Community
                </span>
                <div className="space-y-2 text-white">
                  <h1 className="text-3xl font-semibold sm:text-4xl">เข้าสู่ระบบ CIS Community</h1>
                  <p className="text-sm text-gray-400 sm:text-base">
                    ยินดีต้อนรับกลับสู่เครือข่ายของคณะวิทยาการสารสนเทศ ร่วมอัปเดตข่าวสาร แลกเปลี่ยนประสบการณ์ และติดตามเพื่อนร่วมรุ่นได้ในที่เดียว
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="flex flex-col gap-2 text-sm font-medium text-gray-300">
                    <span>อีเมลมหาวิทยาลัย</span>
                    <div className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/70 px-4 py-3 shadow-inner transition focus-within:border-yellow-300 focus-within:ring-4 focus-within:ring-yellow-300/20">
                      <svg
                        className="h-4 w-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.75 6.75l7.276 4.366a1.5 1.5 0 001.448 0L19.75 6.75m-15.998 0A2.25 2.25 0 016 4.5h12a2.25 2.25 0 012.25 2.25v10.5A2.25 2.25 0 0118 19.5H6a2.25 2.25 0 01-2.25-2.25V6.75z"
                        />
                      </svg>
                      <input
                        id="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="name@student.kku.ac.th"
                        className="flex-1 bg-transparent text-base text-white placeholder-gray-500 focus:outline-none"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                        disabled={busy}
                        aria-invalid={Boolean(emailError) || undefined}
                        aria-describedby={emailError ? "login-email-error" : undefined}
                      />
                    </div>
                  </label>
                  {emailError && (
                    <p id="login-email-error" className="px-1 text-xs font-medium text-amber-300">
                      {emailError}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="flex flex-col gap-2 text-sm font-medium text-gray-300">
                    <span>รหัสผ่าน</span>
                    <div className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-900/70 px-4 py-3 shadow-inner transition focus-within:border-yellow-300 focus-within:ring-4 focus-within:ring-yellow-300/20">
                      <svg
                        className="h-4 w-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        aria-hidden
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 18a3.75 3.75 0 10-7.5 0m7.5 0a3.75 3.75 0 01-7.5 0m7.5 0h3.75a2.25 2.25 0 002.25-2.25V11.1a2.25 2.25 0 00-1.032-1.89l-6.75-4.5a2.25 2.25 0 00-2.436 0l-6.75 4.5A2.25 2.25 0 002.25 11.1V15.75A2.25 2.25 0 004.5 18h3.75"
                        />
                      </svg>
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        className="flex-1 bg-transparent text-base text-white placeholder-gray-500 focus:outline-none"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                        disabled={busy}
                        aria-invalid={Boolean(passwordError) || undefined}
                        aria-describedby={passwordError ? "login-password-error" : undefined}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="text-xs font-semibold text-yellow-300 transition hover:text-yellow-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300/40 focus-visible:ring-offset-0"
                      >
                        {showPassword ? "ซ่อน" : "แสดง"}
                      </button>
                    </div>
                  </label>
                  {passwordError && (
                    <p id="login-password-error" className="px-1 text-xs font-medium text-amber-300">
                      {passwordError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-400">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-700 bg-gray-900 text-yellow-300 focus:ring-yellow-300/50"
                      checked={rememberEmail}
                      onChange={(event) => handleRememberChange(event.target.checked)}
                      disabled={busy}
                    />
                    <span className="select-none">จดจำอีเมลของฉัน</span>
                  </label>
                  <a
                    href="mailto:cis.contact@kku.ac.th"
                    className="font-semibold text-yellow-300 transition hover:text-yellow-200"
                  >
                    ต้องการความช่วยเหลือ?
                  </a>
                </div>

                {error && (
                  <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm font-medium text-amber-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 px-4 py-3 text-base font-semibold text-gray-900 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-80"
                >
                  {busy ? (
                    <>
                      <span className="inline-flex h-5 w-5 animate-spin rounded-full border-2 border-gray-900/30 border-t-gray-900" />
                      กำลังตรวจสอบ...
                    </>
                  ) : (
                    <>
                      เข้าสู่ระบบ
                      <svg
                        className="h-4 w-4 transition duration-200 group-hover:translate-x-1"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path
                          fillRule="evenodd"
                          d="M12.293 4.293a1 1 0 011.414 0l4 4a1 1 0 01.21 1.09l-.21.324-4 4a1 1 0 01-1.497-1.32l.083-.094L14.586 11H4a1 1 0 01-.117-1.993L4 9h10.586l-2.293-2.293a1 1 0 01-.083-1.32l.083-.094z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500">
                  ระบบรองรับเฉพาะบัญชีอีเมลของมหาวิทยาลัยขอนแก่น โปรดติดต่อผู้ดูแลหากคุณยังไม่ได้รับสิทธิ์เข้าถึง
                </p>
              </form>
            </div>

            <div className="relative z-10 rounded-2xl border border-gray-800 bg-gray-900/70 p-5 text-xs text-gray-400">
              <p className="font-semibold text-gray-200">คำแนะนำด้านความปลอดภัย</p>
              <p className="mt-2 leading-relaxed">
                ออกจากระบบทุกครั้งหลังใช้งานบนอุปกรณ์สาธารณะ และอย่าแบ่งปันรหัสผ่านกับผู้อื่นเพื่อความปลอดภัยของบัญชีคุณ
              </p>
            </div>
          </section>

          <section className="relative hidden overflow-hidden md:flex md:flex-col">
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-300 to-yellow-500"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.45),_transparent_55%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.12)_0%,_transparent_45%,_rgba(255,255,255,0.18)_100%)] mix-blend-overlay"
            />
            <div className="relative flex flex-1 flex-col justify-between px-10 py-12 text-gray-900">
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-900">
                    ชุมชนคนไอที
                  </span>
                  <h2 className="text-3xl font-semibold leading-tight text-gray-950">
                    พื้นที่แลกเปลี่ยนสำหรับนักศึกษา <span className="text-gray-800/70">CIS</span>
                  </h2>
                  <p className="text-sm leading-relaxed text-gray-800/80">
                    พบเพื่อนร่วมชั้น เรียนรู้จากศิษย์เก่า และอัปเดตกิจกรรมคณะได้แบบเรียลไทม์ด้วยฟีดกลางที่ออกแบบใหม่ให้ใช้งานง่าย
                  </p>
                </div>

                <div className="space-y-4 text-sm font-medium text-gray-900">
                  <div className="flex items-start gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-lg shadow-amber-500/20 backdrop-blur">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-900/10 text-xs font-semibold">
                      1
                    </span>
                    <div>
                      <p className="font-semibold">ติดตามสถานะจากเพื่อนร่วมรุ่น</p>
                      <p className="text-xs font-normal text-gray-700">
                        แชร์เรื่องราวและกิจกรรมได้ทันทีในฟีดกลาง พร้อมปฏิกิริยาและคอมเมนต์แบบเรียลไทม์
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-white/70 px-4 py-3 shadow-lg shadow-amber-500/15 backdrop-blur">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-900/10 text-xs font-semibold">
                      2
                    </span>
                    <div>
                      <p className="font-semibold">โปรไฟล์ส่วนตัวที่ชัดเจน</p>
                      <p className="text-xs font-normal text-gray-700">
                        จัดการข้อมูลตนเอง แนบผลงาน และเลือกสิ่งที่อยากให้เพื่อนเห็นได้ง่าย
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-white/60 px-4 py-3 shadow-lg shadow-amber-500/10 backdrop-blur">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-900/10 text-xs font-semibold">
                      3
                    </span>
                    <div>
                      <p className="font-semibold">อัปเดตข่าวสารคณะ</p>
                      <p className="text-xs font-normal text-gray-700">
                        รู้ทันกิจกรรม ทุนการศึกษา และโอกาสฝึกงานผ่านศูนย์กลางข้อมูลเดียว
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/80 p-6 text-sm text-gray-800 shadow-xl shadow-amber-500/25 backdrop-blur">
                <p className="font-semibold text-gray-900">เทรนด์ UI ล่าสุด</p>
                <p className="mt-2 leading-relaxed text-gray-700">
                  อินเทอร์เฟซใหม่เน้นสีเหลือง-เทาเพื่อความสดใสและมืออาชีพ พร้อมเลย์เอาต์ที่ปรับกับทุกหน้าจอ ให้คุณใช้งานได้อย่างมั่นใจ
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

