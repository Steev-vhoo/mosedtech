import type { InterviewReport } from "@/lib/types";
import { CountUp, Reveal } from "./Motion";
import { ScoreBar } from "./ui";

export function InterviewReportView({ report, compact }: { report: InterviewReport; compact?: boolean }) {
  const lowest = Math.min(...report.skills.map((s) => s.score));
  return (
    <div className={`grid gap-5 items-start ${compact ? "" : "lg:grid-cols-[1fr_1.4fr] lg:gap-10"}`}>
      <div className="flex flex-col gap-5">
        <section className="brand-gradient-animated rounded-3xl p-5 flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Overall readiness</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-5xl font-bold leading-none">
              <CountUp value={report.overall / 10} decimals={1} />
            </span>
            <span className="font-semibold">/ 10</span>
          </div>
          <span className="text-sm leading-relaxed">{report.summary}</span>
        </section>

        <section className="flex flex-col gap-2.5">
          <h2 className="font-semibold">Skills breakdown</h2>
          {report.skills.map((s, i) => (
            <ScoreBar key={s.name} label={s.name} score={s.score} highlight={s.score === lowest} order={i} />
          ))}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-semibold">Practise next</h2>
          <ul className="list-disc pl-5 text-sm flex flex-col gap-1">
            {report.practiseNext.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold">Question by question</h2>
        {report.perQuestion.map((q, i) => (
          <Reveal key={i} order={i}>
            <details open={i === 0} className="border border-line rounded-2xl p-3 text-sm leading-relaxed transition-colors hover:border-brand-deep">
              <summary className="font-semibold cursor-pointer min-h-6">
                Q{i + 1} · {q.question} — {q.score}/10
              </summary>
              <div className="flex flex-col gap-2 mt-2">
                <div>
                  <span className="font-semibold text-success">Went well: </span>
                  {q.wentWell}
                </div>
                <div>
                  <span className="font-semibold text-brand-text">Improve: </span>
                  {q.improve}
                </div>
                <div className="bg-neutral-100 rounded-xl p-3">
                  <span className="font-semibold">Stronger answer: </span>
                  {q.strongerAnswer}
                </div>
              </div>
            </details>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
