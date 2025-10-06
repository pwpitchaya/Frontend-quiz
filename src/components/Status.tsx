"use client";
import React from "react";
import { api, apiFetch } from "../lib/api";

type Status = {
  id?: string | number;
  _id?: string;
  content?: string;
  created_at?: string;
  createdAt?: string;
  author?: { name?: string; email?: string; [key: string]: unknown };
  user?: { name?: string; email?: string; [key: string]: unknown };
  liked?: boolean;
  likes_count?: number;
  likes?: Array<unknown>;
};

type Comment = {
  id?: string | number;
  _id?: string;
  content?: string;
  author?: { name?: string; email?: string };
  user?: { name?: string; email?: string };
  created_at?: string;
};

const DEFAULT_NAME = "สมาชิกนิรนาม";
const formatRelativeTime = (input: string | undefined) => {
  if (!input) return "";
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) return new Date().toLocaleString("th-TH");

  const diff = Date.now() - date.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return "เมื่อครู่";
  if (diff < hour) return `${Math.floor(diff / minute)} นาทีที่แล้ว`;
  if (diff < day) return `${Math.floor(diff / hour)} ชั่วโมงที่แล้ว`;
  if (diff < day * 7) return `${Math.floor(diff / day)} วันที่แล้ว`;
  return date.toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" });
};

const getDisplayName = (data?: { name?: string; email?: string }) => {
  return data?.name || data?.email || DEFAULT_NAME;
};

const getInitial = (name: string) => {
  const trimmed = name.trim();
  return trimmed ? trimmed[0]?.toUpperCase() : "?";
};

export function StatusCard({ item, reload }: { item: Status; reload: () => void }) {
  const [liking, setLiking] = React.useState(false);
  const id = item.id ?? item._id;
  const author = item.author ?? item.user;
  const createdAt = item.created_at ?? (item as any).timestamp ?? item.createdAt;
  const likeCount = item.likes_count ?? item.likes?.length ?? 0;

  const handleToggleLike = async () => {
    if (liking || !id) return;
    setLiking(true);
    try {
      const url = item.liked ? api.unlike(id as string | number) : api.like(id as string | number);
      await apiFetch(url, { method: "POST" });
      reload();
    } catch (error) {
      console.error(error);
    } finally {
      setLiking(false);
    }
  };

  return (
    <article className="rounded-[2.25rem] border border-gray-800 bg-gray-900/80 p-6 text-gray-100 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.9)]">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-yellow-300 text-base font-semibold text-gray-900">
          {getInitial(getDisplayName(author))}
        </div>
        <div className="flex-1 space-y-3">
          <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-100">{getDisplayName(author)}</p>
              <p className="text-xs text-gray-500">{formatRelativeTime(createdAt)}</p>
            </div>
          </header>
          {item.content && <p className="whitespace-pre-wrap text-sm text-gray-200">{item.content}</p>}
          <footer className="flex flex-wrap items-center gap-2 text-sm">
            <button
              onClick={handleToggleLike}
              disabled={liking}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition ${
                item.liked
                  ? "border-yellow-300/70 bg-yellow-300/10 text-yellow-200"
                  : "border-gray-700 text-gray-400 hover:border-yellow-300/40 hover:bg-gray-900 hover:text-yellow-100"
              } disabled:cursor-not-allowed`}
            >
              <span>{item.liked ? "💛" : "🤍"}</span>
              <span>{item.liked ? "แสดงความรู้สึกแล้ว" : "ให้กำลังใจ"}</span>
              <span className="text-xs text-gray-500">({likeCount})</span>
            </button>
            {id && <CommentsButton statusId={id} onCommentSaved={reload} />}
          </footer>
        </div>
      </div>
    </article>
  );
}

function CommentsButton({
  statusId,
  onCommentSaved,
}: {
  statusId: string | number;
  onCommentSaved: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-3 py-1.5 text-gray-300 transition hover:border-yellow-300/40 hover:text-yellow-100"
      >
        💬 ดูความคิดเห็น
      </button>
      {open && (
        <CommentsDrawer
          statusId={statusId}
          onClose={() => setOpen(false)}
          onCommentSaved={onCommentSaved}
        />
      )}
    </>
  );
}

function CommentsDrawer({
  statusId,
  onClose,
  onCommentSaved,
}: {
  statusId: string | number;
  onClose: () => void;
  onCommentSaved: () => void;
}) {
  const [list, setList] = React.useState<Comment[] | null>(null);
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const loadComments = React.useCallback(async () => {
    setError(null);
    try {
      const data: any = await apiFetch(api.comments(statusId));
      const arr = data?.data ?? data ?? [];
      setList(Array.isArray(arr) ? (arr as Comment[]) : []);
    } catch (err: any) {
      setError(err?.message ?? "ไม่สามารถดึงความคิดเห็นได้");
      setList([]);
    }
  }, [statusId]);

  React.useEffect(() => {
    loadComments();
  }, [loadComments]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    setSubmitting(true);
    setError(null);
    try {
      await apiFetch(api.comments(statusId), {
        method: "POST",
        body: JSON.stringify({ content: value }),
      });
      setText("");
      await loadComments();
      onCommentSaved();
    } catch (err: any) {
      setError(err?.message ?? "บันทึกความคิดเห็นไม่สำเร็จ");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col border-l border-gray-800 bg-gray-950/95 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-800 px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-gray-100">ความคิดเห็นจากชุมชน</h3>
            <p className="text-xs text-gray-500">ร่วมต่อยอดมุมมองและแบ่งปันคำแนะนำได้ที่นี่</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-gray-700 px-3 py-1 text-sm text-gray-300 transition hover:border-yellow-300/40 hover:text-yellow-100"
          >
            ปิด
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {error && (
            <div className="rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-3 text-sm font-medium text-amber-100">
              {error}
            </div>
          )}
          {!list && !error && (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse space-y-2 rounded-xl border border-gray-800 bg-gray-900/70 px-4 py-3">
                  <div className="h-3 w-1/5 rounded bg-gray-800" />
                  <div className="h-3 w-2/3 rounded bg-gray-800/70" />
                </div>
              ))}
            </div>
          )}
          {list && list.length === 0 && !error && (
            <div className="rounded-xl border border-dashed border-gray-700 px-4 py-6 text-center text-sm text-gray-400">
              ยังไม่มีความคิดเห็นในโพสต์นี้ มาเป็นคนแรกที่ตอบกลับได้เลย!
            </div>
          )}
          {list && list.length > 0 && (
            <div className="space-y-3">
              {list.map((comment) => (
                <div key={comment.id || comment._id} className="rounded-2xl border border-gray-800 bg-gray-900/70 px-4 py-3">
                  <p className="text-sm font-medium text-gray-100">
                    {getDisplayName(comment.author ?? comment.user)}
                  </p>
                  <p className="mb-2 text-xs text-gray-500">
                    {formatRelativeTime(comment.created_at)}
                  </p>
                  <p className="text-sm text-gray-200 whitespace-pre-wrap">{comment.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-gray-800 px-5 py-4">
          <div className="space-y-3">
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={3}
              className="w-full resize-none rounded-2xl border border-gray-800 bg-gray-950/60 px-4 py-3 text-sm text-gray-100 focus:border-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-300/20"
              placeholder="พิมพ์ความคิดเห็นของคุณ..."
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:border-yellow-300/40 hover:text-yellow-100"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={!text.trim() || submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-300 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-900/30 border-t-gray-900" />
                    กำลังส่ง...
                  </>
                ) : (
                  "เผยแพร่ความคิดเห็น"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
