"use client";

import Link from "next/link";
import { useState } from "react";
import { CVDocument, downloadAsWord } from "@/components/CVDocument";
import { ChatIcon, ChevronRight, FileCheckIcon, PenIcon } from "@/components/Icons";
import { InterviewReportView } from "@/components/InterviewReportView";
import { btnSecondary, card } from "@/components/ui";
import { update, useStore } from "@/lib/store";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function DashboardPage() {
  const { cvs, interviews } = useStore();
  const [openCv, setOpenCv] = useState<string | null>(null);
  const [openInterview, setOpenInterview] = useState<string | null>(null);

  function deleteAll() {
    if (!confirm("Delete all your saved CVs, interview reports and profile from this device?")) return;
    update((s) => ({ ...s, cvs: [], interviews: [] }));
    try {
      localStorage.removeItem("mos-profile");
    } catch {}
  }

  return (
    <div className="stagger flex flex-col gap-6">
      <section>
        <h1 className="text-2xl md:text-3xl font-bold">My dashboard</h1>
        <p className="text-sm text-muted">Keep going — every practice gets you closer.</p>
      </section>

      <section className="bg-ink text-white rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-1 md:gap-6">
        <div className="flex flex-col gap-1 flex-1">
          <span className="text-xs font-semibold text-brand-light">FREE DURING LAUNCH</span>
          <span className="font-semibold">All MOS Careers tools are free to use.</span>
          <span className="text-sm text-neutral-300">
            You have {cvs.length} saved {cvs.length === 1 ? "CV" : "CVs"} and {interviews.length} interview {interviews.length === 1 ? "report" : "reports"}.
          </span>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2 md:gap-4">
        {[
          { href: "/cv-review", label: "Review CV", Icon: FileCheckIcon },
          { href: "/cv-builder", label: "Build CV", Icon: PenIcon },
          { href: "/interview", label: "Interview", Icon: ChatIcon },
        ].map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className={`${card} lift !p-3 flex flex-col items-center gap-1.5 text-xs font-semibold text-center hover:border-brand-deep`}
          >
            <span className="text-brand-text">
              <Icon />
            </span>
            {label}
          </Link>
        ))}
      </section>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        <section className="flex flex-col gap-2">
          <h2 className="font-semibold">My CVs</h2>
          {cvs.length === 0 && <p className="text-sm text-muted">No CVs yet. Your tailored CVs will appear here.</p>}
          {cvs.map((c) => (
            <div key={c.id} className={`${card} !p-3 flex flex-col gap-3`}>
              <button
                type="button"
                onClick={() => setOpenCv(openCv === c.id ? null : c.id)}
                aria-expanded={openCv === c.id}
                className="flex items-center gap-3 text-left min-h-11"
              >
                <span className="w-10 h-12 rounded-md bg-neutral-100 border-l-4 border-brand shrink-0" aria-hidden />
                <span className="flex-1 flex flex-col min-w-0">
                  <span className="text-sm font-medium truncate">{c.jobTitle}</span>
                  <span className="text-xs text-muted capitalize">
                    {c.template} template · {fmt(c.createdAt)}
                  </span>
                </span>
                <ChevronRight className={`size-5 transition-transform ${openCv === c.id ? "rotate-90" : ""}`} />
              </button>
              {openCv === c.id && (
                <>
                  <div className="border border-line rounded-lg overflow-hidden">
                    <CVDocument cv={c.cv} template={c.template} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" className={btnSecondary} onClick={() => window.print()}>
                      Save as PDF
                    </button>
                    <button
                      type="button"
                      className={btnSecondary}
                      onClick={() => downloadAsWord("cv-document", `${c.cv.fullName.replace(/\s+/g, "_")}_CV.doc`)}
                    >
                      Download Word
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-semibold">Interview practice</h2>
          {interviews.length === 0 && <p className="text-sm text-muted">No interviews yet. Your reports will appear here.</p>}
          {interviews.map((iv) => (
            <div key={iv.id} className={`${card} !p-3 flex flex-col gap-3`}>
              <button
                type="button"
                onClick={() => setOpenInterview(openInterview === iv.id ? null : iv.id)}
                aria-expanded={openInterview === iv.id}
                className="flex items-center gap-3 text-left min-h-11"
              >
                <span className="size-11 rounded-full bg-peach text-brand-dark font-bold text-sm flex items-center justify-center shrink-0">
                  {(iv.report.overall / 10).toFixed(1)}
                </span>
                <span className="flex-1 flex flex-col min-w-0">
                  <span className="text-sm font-medium truncate">{iv.jobTitle}</span>
                  <span className="text-xs text-muted">
                    {iv.questionCount} questions · {fmt(iv.createdAt)}
                  </span>
                </span>
                <ChevronRight className={`size-5 transition-transform ${openInterview === iv.id ? "rotate-90" : ""}`} />
              </button>
              {openInterview === iv.id && <InterviewReportView report={iv.report} compact />}
            </div>
          ))}
        </section>
      </div>

      {(cvs.length > 0 || interviews.length > 0) && (
        <button type="button" onClick={deleteAll} className="self-start min-h-11 text-sm font-semibold text-red-700">
          Delete my data
        </button>
      )}
    </div>
  );
}
