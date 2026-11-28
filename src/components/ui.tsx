import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeft } from "./Icons";
import { TypingDots } from "./Motion";

export const btnPrimary =
  "press inline-flex items-center justify-center gap-2 bg-brand text-ink font-bold rounded-2xl min-h-13 px-5 hover:bg-brand-light disabled:opacity-50 disabled:cursor-not-allowed";
export const btnSecondary =
  "press inline-flex items-center justify-center gap-2 border border-ink text-ink font-semibold rounded-xl min-h-12 px-4 text-sm hover:bg-peach";
export const btnDark = "press inline-flex items-center justify-center gap-2 bg-ink text-white font-semibold rounded-xl min-h-11 px-4 text-sm hover:bg-black";
export const field =
  "w-full font-[inherit] text-base border border-field rounded-xl px-3 py-2.5 focus:outline-2 focus:outline-brand-deep focus:border-transparent";
export const card = "border border-line rounded-2xl p-4";

export function PageTitle({ title, back = "/", right }: { title: string; back?: string; right?: ReactNode }) {
  return (
    <div className="no-print flex items-center gap-2 mb-5 -ml-2">
      <Link href={back} aria-label="Back" className="size-11 flex items-center justify-center rounded-lg hover:bg-peach">
        <ChevronLeft className="size-[22px]" />
      </Link>
      <h1 className="text-xl font-bold flex-1">{title}</h1>
      {right}
    </div>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-5 py-16 text-center">
      <div className="relative size-24 flex items-center justify-center" aria-hidden>
        <span className="absolute inset-0 rounded-full border-4 border-peach border-t-brand-deep border-r-brand animate-spin" />
        <Image src="/mos-logo.png" alt="" width={56} height={56} className="animate-pulse-soft" />
      </div>
      <span className="font-medium">
        <TypingDots label={label} />
      </span>
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-xl border border-red-300 bg-red-50 text-red-800 px-4 py-3 text-sm">
      {message}
    </div>
  );
}

export function Pill({ children, active, onClick }: { children: ReactNode; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`press transition-colors duration-200 min-h-11 px-4 rounded-full text-sm ${active ? "bg-ink text-white font-semibold border-2 border-ink" : "border border-field bg-white"}`}
    >
      {children}
    </button>
  );
}

export function ScoreBar({
  label,
  score,
  max = 10,
  highlight,
  order = 0,
}: {
  label: string;
  score: number;
  max?: number;
  highlight?: boolean;
  order?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold">
          {score}/{max}
        </span>
      </div>
      <div className="h-2 rounded-full bg-line">
        <div
          className={`animate-grow-x h-full rounded-full ${highlight ? "bg-brand-deep" : "bg-ink"}`}
          style={{ width: `${(score / max) * 100}%`, "--i": order } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export async function postJSON<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({ error: "Unexpected response from the server." }));
  if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
  return data as T;
}
