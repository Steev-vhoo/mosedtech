"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CVDocument, downloadAsWord } from "@/components/CVDocument";
import { ErrorBox, PageTitle, Spinner, btnPrimary, btnSecondary, card, field, postJSON } from "@/components/ui";
import { newId, unstash, update } from "@/lib/store";
import type { BuiltCV, TemplateId } from "@/lib/types";

const TEMPLATES: { id: TemplateId; label: string; hint: string }[] = [
  { id: "classic", label: "Classic", hint: "Banks, public sector, NGOs" },
  { id: "modern", label: "Modern", hint: "Tech, marketing, startups" },
  { id: "graduate", label: "Graduate", hint: "Education first, for NSS & fresh grads" },
];

const PROFILE_KEY = "mos-profile";

export default function CVBuilderPage() {
  const [profile, setProfile] = useState({ fullName: "", email: "", phone: "", location: "", linkedin: "", background: "" });
  const [jobAd, setJobAd] = useState("");
  const [template, setTemplate] = useState<TemplateId>("classic");
  const [withCoverLetter, setWithCoverLetter] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cv, setCv] = useState<BuiltCV | null>(null);
  const [tab, setTab] = useState<"cv" | "letter">("cv");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      if (saved) setProfile(JSON.parse(saved));
    } catch {}
    const lastJobAd = unstash<string>("mos-last-jobad");
    if (lastJobAd) setJobAd(lastJobAd);
  }, []);

  const set = (k: keyof typeof profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setProfile({ ...profile, [k]: e.target.value });

  async function generate() {
    setError("");
    if (!profile.fullName.trim() || profile.background.trim().length < 50)
      return setError("Please add your name and tell us about your education and experience.");
    if (jobAd.trim().length < 50) return setError("Please paste the full job ad.");
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
    setLoading(true);
    try {
      const result = await postJSON<BuiltCV>("/api/cv-build", { ...profile, jobAd, withCoverLetter });
      update((s) => ({ ...s, cvs: [{ id: newId(), createdAt: new Date().toISOString(), jobTitle: result.headline, template, cv: result }, ...s.cvs] }));
      setCv(result);
      setTab("cv");
      window.scrollTo({ top: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Spinner label="Writing your tailored CV…" />;

  if (cv) {
    const fileBase = cv.fullName.replace(/\s+/g, "_") || "CV";
    return (
      <div className="grid lg:grid-cols-[1fr_340px] lg:grid-rows-[auto_1fr] gap-4 lg:gap-x-8 lg:gap-y-5 items-start">
        <div className="no-print flex flex-col gap-4 lg:col-start-2 lg:row-start-1">
          <button type="button" onClick={() => setCv(null)} className="self-start min-h-11 text-sm font-semibold text-brand-text">
            ← Edit details
          </button>
          <h1 className="text-xl font-bold">Your tailored CV is ready</h1>
          {cv.checkBeforeSending.length > 0 && (
            <div className="bg-cream rounded-xl p-3 text-sm">
              <span className="font-semibold">Check before sending:</span>
              <ul className="list-disc pl-5 mt-1">
                {cv.checkBeforeSending.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-2 flex-wrap" role="group" aria-label="Template">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={template === t.id}
                onClick={() => setTemplate(t.id)}
                className={`min-h-11 px-4 rounded-full text-sm ${template === t.id ? "bg-ink text-white font-semibold" : "border border-field"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {cv.coverLetter && (
            <div className="flex border-b border-line" role="tablist">
              {(["cv", "letter"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`min-h-11 px-4 text-sm font-semibold border-b-[3px] ${tab === t ? "border-brand-deep" : "border-transparent text-muted"}`}
                >
                  {t === "cv" ? "CV" : "Cover letter"}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2 border border-line rounded-xl overflow-hidden shadow-sm print:border-0 print:shadow-none lg:max-w-[794px] w-full">
          {tab === "cv" ? (
            <CVDocument cv={cv} template={template} />
          ) : (
            <div id="cv-letter" style={{ fontFamily: "Arial, Helvetica, sans-serif", fontSize: 13, lineHeight: 1.6, padding: "24px", whiteSpace: "pre-line" }}>
              {cv.coverLetter}
            </div>
          )}
        </div>

        <div className="no-print lg:col-start-2 lg:row-start-2 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={btnSecondary} onClick={() => window.print()}>
              Save as PDF
            </button>
            <button
              type="button"
              className={btnSecondary}
              onClick={() => downloadAsWord(tab === "cv" ? "cv-document" : "cv-letter", `${fileBase}_${tab === "cv" ? "CV" : "Cover_Letter"}.doc`)}
            >
              Download Word
            </button>
          </div>
          <Link href="/interview" className={btnPrimary}>
            Now practise the interview
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="stagger flex flex-col gap-6">
      <PageTitle title="CV Builder" />
      <p className="hidden md:block text-muted -mt-4">Fill in your details once, paste a job ad, and get a CV and cover letter written for that role.</p>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-10 items-start">
        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-3">
            <h2 className="font-semibold">1. About you</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {(
                [
                  ["fullName", "Full name", "text"],
                  ["phone", "Phone", "tel"],
                  ["email", "Email", "email"],
                  ["location", "Town / city", "text"],
                ] as const
              ).map(([k, label, type]) => (
                <label key={k} className="flex flex-col gap-1 text-sm">
                  {label}
                  <input type={type} value={profile[k]} onChange={set(k)} className={field} />
                </label>
              ))}
              <label className="flex flex-col gap-1 text-sm sm:col-span-2">
                LinkedIn (optional)
                <input type="url" value={profile.linkedin} onChange={set("linkedin")} className={field} />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-sm">
              Your education, experience and skills
              <textarea
                rows={9}
                value={profile.background}
                onChange={set("background")}
                className={field}
                placeholder={
                  "Paste your current CV here, or write it out:\n- Education (school, course, years)\n- Jobs, national service, internships (what you did)\n- Skills, volunteering, leadership roles"
                }
              />
            </label>
            <p className="text-xs text-muted">Saved on this device so you can make a new CV for each job quickly.</p>
          </section>

          <section className="flex flex-col gap-2">
            <label htmlFor="jd" className="font-semibold">
              2. Paste the job ad
            </label>
            <textarea
              id="jd"
              rows={6}
              value={jobAd}
              onChange={(e) => setJobAd(e.target.value)}
              placeholder="Paste the full job description here"
              className={field}
            />
          </section>
        </div>

        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:bg-neutral-50 lg:rounded-2xl lg:p-6">
          <section className="flex flex-col gap-2">
            <span className="font-semibold">3. Pick a template</span>
            <div className="grid grid-cols-3 gap-2.5">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={template === t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`press lift rounded-xl p-2.5 flex flex-col gap-1.5 text-left bg-white ${template === t.id ? "border-[3px] border-brand-deep" : "border border-line"}`}
                >
                  <TemplateThumb id={t.id} />
                  <span className="text-xs font-semibold">{t.label}</span>
                  <span className="text-[11px] text-muted leading-snug">{t.hint}</span>
                </button>
              ))}
            </div>
          </section>

          <label className="flex items-center gap-3 min-h-11">
            <input type="checkbox" checked={withCoverLetter} onChange={(e) => setWithCoverLetter(e.target.checked)} className="size-5 accent-brand-deep" />
            Include a matching cover letter
          </label>

          <div className={`${card} !bg-cream !border-0 text-xs leading-relaxed`}>
            The AI only rewrites what you give it. It never adds jobs, degrees or skills you don't have.
          </div>

          {error && <ErrorBox message={error} />}
          <button type="button" onClick={generate} className={btnPrimary}>
            Generate my CV — free
          </button>
        </div>
      </div>
    </div>
  );
}

function TemplateThumb({ id }: { id: TemplateId }) {
  const line = (w: string, color = "bg-field", h = "h-1") => <span className={`block ${h} rounded-sm ${color}`} style={{ width: w }} />;
  if (id === "modern")
    return (
      <span className="h-24 rounded-md bg-neutral-100 flex overflow-hidden" aria-hidden>
        <span className="w-[30%] bg-brand" />
        <span className="flex-1 p-2 flex flex-col gap-1.5">
          {line("70%", "bg-ink", "h-1.5")}
          {line("100%")}
          {line("85%")}
          {line("90%")}
        </span>
      </span>
    );
  return (
    <span className={`h-24 rounded-md bg-neutral-100 p-2 flex flex-col gap-1.5 ${id === "graduate" ? "items-center" : ""}`} aria-hidden>
      {line("60%", "bg-ink", "h-2")}
      {id === "graduate" && line("40%", "bg-brand-deep")}
      {line("100%")}
      {line("90%")}
      {line("95%")}
    </span>
  );
}
