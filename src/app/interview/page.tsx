"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SendIcon } from "@/components/Icons";
import { TypingDots } from "@/components/Motion";
import { InterviewReportView } from "@/components/InterviewReportView";
import { ErrorBox, PageTitle, Pill, Spinner, btnPrimary, btnSecondary, field, postJSON } from "@/components/ui";
import { newId, unstash, update } from "@/lib/store";
import { TRACKS, type InterviewPlan, type InterviewReport, type InterviewTurn, type TrackId } from "@/lib/types";

type Message = { from: "ai" | "me"; text: string };

export default function InterviewPage() {
  const [stage, setStage] = useState<"setup" | "chat" | "report">("setup");
  const [jobAd, setJobAd] = useState("");
  const [track, setTrack] = useState<TrackId>("general");
  const [count, setCount] = useState(5);
  const [plan, setPlan] = useState<InterviewPlan | null>(null);
  const [turns, setTurns] = useState<InterviewTurn[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [current, setCurrent] = useState(0);
  const [awaitingFollowUp, setAwaitingFollowUp] = useState(false);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [report, setReport] = useState<InterviewReport | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lastJobAd = unstash<string>("mos-last-jobad");
    if (lastJobAd) setJobAd(lastJobAd);
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  async function start() {
    setError("");
    setBusy("Preparing your interview questions…");
    try {
      const p = await postJSON<InterviewPlan>("/api/interview", { action: "start", jobAd, track, count });
      setPlan(p);
      setTurns([]);
      setCurrent(0);
      setMessages([
        { from: "ai", text: `Good day, and thank you for coming in. This is a practice interview for: ${p.jobTitle}. Let's begin.` },
        { from: "ai", text: p.questions[0].text },
      ]);
      setStage("chat");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  async function nextQuestion(updated: InterviewTurn[]) {
    const next = current + 1;
    if (!plan || next >= plan.questions.length) return finish(updated);
    setCurrent(next);
    setMessages((m) => [...m, { from: "ai", text: plan.questions[next].text }]);
  }

  async function send(skip = false) {
    if (!plan) return;
    const text = skip ? "(Skipped)" : answer.trim();
    if (!text) return;
    setAnswer("");
    setError("");
    setMessages((m) => [...m, { from: "me", text }]);

    if (awaitingFollowUp) {
      const updated = turns.map((t, i) => (i === turns.length - 1 ? { ...t, followUpAnswer: text } : t));
      setTurns(updated);
      setAwaitingFollowUp(false);
      return nextQuestion(updated);
    }

    const turn: InterviewTurn = { question: plan.questions[current].text, answer: text };
    const updated = [...turns, turn];
    setTurns(updated);
    if (skip) return nextQuestion(updated);

    setBusy("typing");
    try {
      const { followUp } = await postJSON<{ followUp: string }>("/api/interview", { action: "followup", jobAd, turn });
      if (followUp) {
        const withFollowUp = updated.map((t, i) => (i === updated.length - 1 ? { ...t, followUp } : t));
        setTurns(withFollowUp);
        setAwaitingFollowUp(true);
        setMessages((m) => [...m, { from: "ai", text: followUp }]);
      } else {
        await nextQuestion(updated);
      }
    } catch {
      // A failed follow-up shouldn't stop the interview.
      await nextQuestion(updated);
    } finally {
      setBusy("");
    }
  }

  async function finish(finalTurns: InterviewTurn[]) {
    const answered = finalTurns.filter((t) => t.answer !== "(Skipped)");
    if (!answered.length) {
      setStage("setup");
      return setError("Answer at least one question to get a report.");
    }
    setBusy("Scoring your answers and writing your report…");
    setStage("report");
    try {
      const r = await postJSON<InterviewReport>("/api/interview", { action: "report", jobAd, turns: answered });
      setReport(r);
      update((s) => ({
        ...s,
        interviews: [
          { id: newId(), createdAt: new Date().toISOString(), jobTitle: plan?.jobTitle ?? "Interview", questionCount: answered.length, report: r },
          ...s.interviews,
        ],
      }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  if (stage === "report") {
    if (busy) return <Spinner label={busy} />;
    return (
      <div className="flex flex-col gap-5 max-w-5xl mx-auto w-full">
        <PageTitle title="Interview report" back="/dashboard" />
        {error && <ErrorBox message={error} />}
        {report && <InterviewReportView report={report} />}
        {!report && error && (
          <button type="button" className={btnPrimary} onClick={() => finish(turns)}>
            Try again
          </button>
        )}
        <div className="flex flex-col lg:flex-row gap-2 lg:max-w-2xl">
          <button
            type="button"
            className={`${btnPrimary} lg:flex-1`}
            onClick={() => {
              setStage("setup");
              setReport(null);
            }}
          >
            Practise again
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={btnSecondary} onClick={() => window.print()}>
              Save as PDF
            </button>
            <a href="https://wa.me/233559196426?text=Hi%20MOS%20Edtech%2C%20I%27d%20like%20to%20book%20a%20live%20mock%20interview" className={btnSecondary}>
              Book live mock
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "chat" && plan) {
    const progress = ((current + 1) / plan.questions.length) * 100;
    return (
      <div className="flex flex-col min-h-[calc(100dvh-170px)] max-w-3xl mx-auto w-full">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1">
            <h1 className="font-bold">Mock Interview</h1>
            <p className="text-xs text-muted">{plan.jobTitle}</p>
          </div>
          <button type="button" onClick={() => finish(turns)} className="min-h-11 px-2 text-sm font-semibold text-brand-text">
            End &amp; get report
          </button>
        </div>
        <div className="flex flex-col gap-1.5 mb-4">
          <div className="flex justify-between text-xs">
            <span className="font-semibold">
              Question {current + 1} of {plan.questions.length}
            </span>
            <span className="text-muted capitalize">{plan.questions[current].category}</span>
          </div>
          <div className="h-1.5 rounded-full bg-line overflow-hidden">
            <div className="h-full bg-brand-deep transition-all duration-700 ease-out" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3 bg-neutral-50 rounded-2xl p-3" aria-live="polite">
          {messages.map((m, i) =>
            m.from === "ai" ? (
              <div key={i} className="msg-ai flex gap-2 items-end">
                <Image src="/mos-logo.png" alt="" width={32} height={32} className="rounded-full bg-white border border-line shrink-0" />
                <div className="bg-white border border-line rounded-2xl rounded-bl-sm p-3 text-sm leading-relaxed max-w-[80%]">{m.text}</div>
              </div>
            ) : (
              <div key={i} className="msg-me self-end bg-ink text-white rounded-2xl rounded-br-sm p-3 text-sm leading-relaxed max-w-[80%] whitespace-pre-line">
                {m.text}
              </div>
            ),
          )}
          {busy === "typing" && (
            <div className="msg-ai pl-10 text-xs text-muted">
              <TypingDots label="Interviewer is thinking…" />
            </div>
          )}
          <div ref={bottom} />
        </div>

        <details className="bg-cream rounded-xl p-3 text-sm mt-3">
          <summary className="font-semibold cursor-pointer">Hint: use the STAR method</summary>
          <p className="mt-2 leading-relaxed">Situation, Task, Action, Result. Finish with what changed because of you.</p>
        </details>

        <form
          className="sticky bottom-16 md:bottom-0 bg-white pt-3 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="answer" className="text-xs text-muted">
            Your answer
          </label>
          <div className="flex gap-2 items-end">
            <textarea
              id="answer"
              rows={3}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={!!busy}
              placeholder="Type your answer…"
              className={`${field} resize-none`}
            />
            <button
              type="submit"
              aria-label="Send answer"
              disabled={!!busy || !answer.trim()}
              className="size-13 shrink-0 rounded-2xl bg-brand flex items-center justify-center disabled:opacity-50"
            >
              <SendIcon />
            </button>
          </div>
          <div className="flex justify-between items-center">
            <button type="button" onClick={() => send(true)} disabled={!!busy} className="min-h-11 text-sm font-semibold text-brand-text">
              Skip question
            </button>
            <span className="text-xs text-muted">Text only · voice coming later</span>
          </div>
        </form>
      </div>
    );
  }

  if (busy) return <Spinner label={busy} />;

  return (
    <div className="stagger flex flex-col gap-6 max-w-5xl mx-auto w-full">
      <PageTitle title="Mock Interview" />
      <p className="hidden md:block text-muted -mt-4">
        Practise with an AI interviewer that asks real questions for your role, follows up like a panel, and scores every answer.
      </p>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
        <section className="flex flex-col gap-2">
          <label htmlFor="jd" className="font-semibold">
            Paste the job ad <span className="font-normal text-sm text-muted">(recommended)</span>
          </label>
          <textarea
            id="jd"
            rows={6}
            value={jobAd}
            onChange={(e) => setJobAd(e.target.value)}
            placeholder="Paste the job description so questions match the role"
            className={`${field} lg:min-h-72`}
          />
        </section>

        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-2">
            <span className="font-semibold">Industry</span>
            <div className="flex flex-wrap gap-2">
              {TRACKS.map((t) => (
                <Pill key={t.id} active={track === t.id} onClick={() => setTrack(t.id)}>
                  {t.label}
                </Pill>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <span className="font-semibold">Number of questions</span>
            <div className="flex flex-wrap gap-2">
              {[3, 5, 8, 10].map((n) => (
                <Pill key={n} active={count === n} onClick={() => setCount(n)}>
                  {n}
                </Pill>
              ))}
            </div>
          </section>

          {error && <ErrorBox message={error} />}
          <button type="button" onClick={start} className={btnPrimary}>
            Start interview — free
          </button>
        </div>
      </div>
    </div>
  );
}
