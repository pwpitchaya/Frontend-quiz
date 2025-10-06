"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { api, apiFetch } from "../lib/api";

export type User = {
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
  [key: string]: unknown;
} | null;

type AuthContextValue = {
  user: User;
  setUser: (user: User) => void;
  refresh: () => Promise<void>;
};

export const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User>(null);
  const [loaded, setLoaded] = React.useState(false);

  const loadProfile = React.useCallback(async () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      setUser(null);
      setLoaded(true);
      return;
    }

    try {
      const profile = await apiFetch<User>(api.me);
      setUser(profile ?? null);
    } catch {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
      setUser(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  React.useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const value = React.useMemo(() => ({ user, setUser, refresh: loadProfile }), [user, loadProfile]);

  if (!loaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-950 text-gray-400">
        <div className="h-12 w-12 rounded-full border-4 border-yellow-300/25 border-t-yellow-300 animate-spin" />
        <span className="text-sm">กำลังเตรียมข้อมูลชุมชน...</span>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export function Guard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) {
    return <LoginPrompt />;
  }
  return <>{children}</>;
}

function LoginPrompt() {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="w-full max-w-md space-y-5 rounded-[2.5rem] border border-gray-800 bg-gray-900/80 p-8 text-center text-gray-100 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.9)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-300 text-2xl font-semibold text-gray-900">
          ♡
        </div>
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-100">เฉพาะสมาชิก CIS Community</h2>
          <p className="text-sm text-gray-400">
            เข้าสู่ระบบด้วยบัญชีมหาวิทยาลัยเพื่อเข้าถึงฟีดกลางและคอนเทนต์ของสาขาวิทยาการคอมพิวเตอร์และสารสนเทศ
          </p>
        </div>
        <button
          onClick={() => router.push("/login")}
          className="w-full rounded-2xl bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:brightness-105"
        >
          เข้าสู่ระบบทันที
        </button>
        <p className="text-xs text-gray-500">
          หากยังไม่มีสิทธิ์เข้าร่วม กรุณาติดต่อผู้ดูแลสาขาหรือฝ่ายวิชาการ คณะสหวิทยาการ
        </p>
      </div>
    </div>
  );
}
