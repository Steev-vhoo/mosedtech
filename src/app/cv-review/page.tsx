"use client";

import Link from "next/link";
import { useState } from "react";
import { CloseIcon, FileCheckIcon, UploadIcon } from "@/components/Icons";
import { ErrorBox, PageTitle, Pill, Spinner, btnPrimary, btnSecondary, card, field } from "@/components/ui";
import { stash } from "@/lib/store";
import type { CVReview } from "@/lib/types";

const ROLES = ["Banking & Finance", "Teaching", "IT & Tech", "NGO", "Sales", "Healthcare", "Other"];

export default function CVReviewPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobAd, setJobAd] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [review, setReview] = useState<CVReview | null>(null);

  async function submit() {
    if (!file) return setError("Please choose your CV file first.");
    setError("");
    setLoading(true);
    try {
      const form = new FormData();
      form.set("cv", file);
      form.set("jobAd", jobAd);
      form.set("role", role);
      const res = await fetch("/api/cv-review", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setReview(data);
      stash("mos-last-jobad", jobAd);
      window.scrollTo({ top: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Spinner label="Reading your CV and preparing your report…" />;
  if (review) return <Results review={review} onBack={() => setReview(null)} />;

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
      <PageTitle title="CV Review" />
      <p className="hidden md:block text-muted -mt-4">Upload your CV and the job ad. In under a minute you&apos;ll see your score and exactly what to fix.</p>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-2">
            <h2 className="font-semibold">Upload your CV</h2>
            {!file ? (
              <label className="border-2 border-dashed border-brand-deep bg-cream rounded-2xl px-4 py-8 flex flex-col items-center gap-2 text-center cursor-pointer focus-within:outline-2 focus-within:outline-brand-deep">
                <span className="text-brand-text">
                  <UploadIcon />
                </span>
                <span className="font-semibold">Tap to choose a file</span>
                <span className="text-xs text-muted">PDF or Word (.docx) · up to 5 MB</span>
                <input
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
              </label>
            ) : (
              <div className={`${card} flex items-center gap-3 !p-3`}>
                <FileCheckIcon />
                <div className="flex-1 min-w-0 flex flex-col">
                  <span className="text-sm font-medium truncate">{file.name}</span>
                  <span className="text-xs text-muted">{(file.size / 1024).toFixed(0)} KB · ready</span>
                </div>
                <button type="button" aria-label="Remove file" onClick={() => setFile(null)} className="size-11 flex items-center justify-center">
                  <CloseIcon />
                </button>
              </div>
            )}
          </section>

          <section className="flex flex-col gap-2">
            <span className="font-semibold">Target field</span>
            <div className="flex flex-wrap gap-2">
              {ROLES.map((r) => (
                <Pill key={r} active={role === r} onClick={() => setRole(role === r ? "" : r)}>
                  {r}
                </Pill>
              ))}
            </div>
          </section>
        </div>

        <section className="flex flex-col gap-2">
          <label htmlFor="jd" className="font-semibold">
            Paste the job ad <span className="font-normal text-sm text-muted">(optional, but better)</span>
          </label>
          <textarea
            id="jd"
            rows={7}
            value={jobAd}
            onChange={(e) => setJobAd(e.target.value)}
            placeholder="e.g. Graduate Trainee — Finance. Requirements: BSc Accounting, Excel, ..."
            className={`${field} lg:flex-1 lg:min-h-64`}
          />
          <span className="text-xs text-muted">With a job ad we can check the keywords hiring software looks for.</span>
        </section>
      </div>

      {error && <ErrorBox message={error} />}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5">
        <button type="button" onClick={submit} className={`${btnPrimary} lg:px-10`}>
          Review my CV — free
        </button>
        <p className="text-xs text-muted text-center lg:text-left">Your CV is only used to create your report.</p>
      </div>
    </div>
  );
}

function Results({ review, onBack }: { review: CVReview; onBack: () => void }) {
  const tone = { good: "text-success", ok: "text-ink", weak: "text-brand-text" } as const;
  const ats = { pass: ["Pass", "text-success"], warning: ["Check layout", "text-brand-text"], fail: ["Problems found", "text-red-700"] } as const;

  return (
    <div className="flex flex-col gap-5 max-w-5xl mx-auto w-full">
      <div className="flex items-center gap-2 -ml-2">
        <button type="button" onClick={onBack} className="min-h-11 px-2 text-sm font-semibold text-brand-text">
          ← Review another CV
        </button>
      </div>
      <h1 className="text-xl md:text-3xl font-bold">Your CV report</h1>

      <div className="grid lg:grid-cols-2 gap-5 lg:gap-10 items-start">
        <div className="flex flex-col gap-5">
          <section className="bg-ink text-white rounded-3xl p-5 flex items-center gap-5">
            <div
              className="size-24 shrink-0 rounded-full flex items-center justify-center"
              style={{ background: `conic-gradient(#F7A21B 0 ${review.score}%, #3A3A3A ${review.score}% 100%)` }}
              role="img"
              aria-label={`Score ${review.score} out of 100`}
            >
              <div className="size-[76px] rounded-full bg-ink flex flex-col items-center justify-center">
                <span className="text-[26px] font-bold leading-none">{review.score}</span>
                <span className="text-xs text-neutral-300">/ 100</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-semibold">{review.verdict}</span>
              <span className="text-sm text-neutral-300">
                {review.hasJobAd ? `Match to the job ad: ${review.jobMatch}%. ` : ""}
                Fix {review.topFixes.length} things to stand out.
              </span>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-2.5">
            <div className={`${card} !p-3 flex flex-col gap-1`}>
              <span className="text-xs text-muted">Readable by hiring software</span>
              <span className={`font-semibold ${ats[review.atsReadable][1]}`}>{ats[review.atsReadable][0]}</span>
            </div>
            {review.checks
              .filter((c) => !/hiring software|ats/i.test(c.label))
              .map((c) => (
                <div key={c.label} className={`${card} !p-3 flex flex-col gap-1`}>
                  <span className="text-xs text-muted">{c.label}</span>
                  <span className={`font-semibold capitalize ${tone[c.status]}`}>{c.status}</span>
                  <span className="text-xs text-muted">{c.note}</span>
                </div>
              ))}
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-semibold">Top fixes</h2>
            <ol className="list-decimal pl-5 text-sm flex flex-col gap-1">
              {review.topFixes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
          </section>
        </div>

        <div className="flex flex-col gap-5">
          {review.missingKeywords.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="font-semibold">Missing keywords</h2>
              <p className="text-xs text-muted">Add only the ones that are true for you.</p>
              <div className="flex flex-wrap gap-1.5">
                {review.missingKeywords.map((k) => (
                  <span key={k} className="text-xs px-2.5 py-1.5 rounded-full bg-peach text-brand-dark font-medium">
                    {k}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-2">
            <h2 className="font-semibold">Stronger bullet points</h2>
            {review.bulletRewrites.map((b) => (
              <div key={b.before} className="border border-line rounded-2xl overflow-hidden text-sm">
                <div className="p-3 bg-neutral-100 flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-muted">BEFORE</span>
                  <span>{b.before}</span>
                </div>
                <div className="p-3 flex flex-col gap-1">
                  <span className="text-[11px] font-semibold text-brand-text">AFTER</span>
                  <span>{b.after}</span>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted">Replace anything in [brackets] with your real details.</p>
          </section>

          <div className="flex flex-col gap-2">
            <Link href="/cv-builder" className={btnPrimary}>
              Fix it for me — build a tailored CV
            </Link>
            <a href="https://wa.me/233559196426?text=Hi%20MOS%20Edtech%2C%20I%27d%20like%20to%20book%20a%20CV%20coaching%20session" className={btnSecondary}>
              Book a human coach on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
