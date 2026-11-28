import Link from "next/link";
import { ChatIcon, ChevronRight, FileCheckIcon, PenIcon } from "@/components/Icons";

const services = [
  { href: "/cv-review", title: "CV Review", text: "Score, missing keywords, better bullet points", Icon: FileCheckIcon },
  { href: "/cv-builder", title: "CV Builder", text: "A CV + cover letter tailored to a job ad", Icon: PenIcon },
  { href: "/interview", title: "Mock Interview", text: "Practise with an AI interviewer, get a report", Icon: ChatIcon },
];

const steps = [
  { n: "1", title: "Check your CV", text: "Upload it with the job ad. See your score and what to fix." },
  { n: "2", title: "Tailor it", text: "Get a CV and cover letter written for that exact role." },
  { n: "3", title: "Practise", text: "Answer real interview questions and get honest feedback." },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-6 md:gap-12">
      <section className="brand-gradient rounded-3xl px-5 py-6 md:p-12 grid md:grid-cols-[1.3fr_1fr] gap-8 items-center">
        <div className="flex flex-col gap-3 md:gap-5">
          <span className="self-start bg-ink text-white text-xs font-semibold px-3 py-1.5 rounded-full">Free AI career tools</span>
          <h1 className="text-[26px] md:text-5xl leading-tight font-bold">Land the job. Your unfair advantage starts here.</h1>
          <p className="text-sm md:text-lg leading-relaxed max-w-xl">
            Get your CV reviewed, tailor it to any job ad, and practise interviews with an AI coach. Free while we launch.
          </p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            <Link href="/cv-review" className="bg-ink text-white font-semibold text-sm md:text-base px-5 md:px-6 rounded-xl min-h-11 md:min-h-13 flex items-center hover:bg-black">
              Check my CV — free
            </Link>
            <Link href="/interview" className="bg-white text-ink font-semibold text-sm md:text-base px-5 md:px-6 rounded-xl min-h-11 md:min-h-13 flex items-center">
              Practise an interview
            </Link>
          </div>
        </div>
        <ReportPreview />
      </section>

      <section className="flex flex-col gap-3 md:gap-5">
        <h2 className="text-lg md:text-2xl font-bold">What do you need today?</h2>
        <div className="grid md:grid-cols-3 gap-3 md:gap-5">
          {services.map(({ href, title, text, Icon }) => (
            <Link
              key={href}
              href={href}
              className="border border-line rounded-2xl p-4 md:p-6 flex md:flex-col gap-3.5 md:gap-4 items-center md:items-start hover:border-brand-deep hover:shadow-sm"
            >
              <span className="size-12 md:size-14 shrink-0 rounded-xl bg-peach text-brand-text flex items-center justify-center">
                <Icon />
              </span>
              <span className="flex-1 flex flex-col gap-0.5 md:gap-1.5">
                <span className="font-semibold md:text-lg">{title}</span>
                <span className="text-sm text-muted">{text}</span>
              </span>
              <span className="md:hidden">
                <ChevronRight />
              </span>
              <span className="hidden md:inline text-sm font-semibold text-brand-text">Start now →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="hidden md:flex flex-col gap-5">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="grid grid-cols-3 gap-5">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-4">
              <span className="size-10 shrink-0 rounded-full bg-ink text-brand-light font-bold flex items-center justify-center">{s.n}</span>
              <span className="flex flex-col gap-1">
                <span className="font-semibold">{s.title}</span>
                <span className="text-sm text-muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-white rounded-2xl p-5 md:p-8 flex flex-col md:flex-row md:items-center gap-1.5 md:gap-6">
        <div className="flex flex-col gap-1.5 flex-1">
          <span className="text-xs font-semibold text-brand-light">COMING SOON</span>
          <span className="font-semibold md:text-xl">MOS Learn &amp; MOS Business</span>
          <span className="text-sm text-neutral-300">Tutoring, coding classes and digital solutions for your business.</span>
        </div>
        <a
          href="https://wa.me/233559196426?text=Hi%20MOS%20Edtech%2C%20please%20add%20me%20to%20the%20waitlist"
          className="text-brand-light md:bg-brand md:text-ink md:px-5 md:rounded-xl text-sm font-semibold mt-1 md:mt-0 min-h-11 flex items-center"
        >
          Join the waitlist on WhatsApp
        </a>
      </section>

      <section className="md:hidden text-sm text-muted flex flex-col gap-1">
        <span className="font-semibold text-ink">Talk to us</span>
        <span>
          <a href="tel:+233559196426" className="underline">0559196426</a> / <a href="tel:+233509509221" className="underline">0509509221</a>
        </span>
        <span>29 Plumbago St, Dansoman Exhibition, near the Amazing Grace SDA church · GPS: GA-567-4268</span>
      </section>
    </div>
  );
}

// Illustration of a CV report, shown beside the hero on larger screens.
function ReportPreview() {
  return (
    <div className="hidden md:flex flex-col gap-3 bg-white rounded-2xl p-5 shadow-xl rotate-1" aria-hidden>
      <div className="flex items-center gap-4 bg-ink text-white rounded-xl p-4">
        <div className="size-16 rounded-full flex items-center justify-center" style={{ background: "conic-gradient(#F7A21B 0 82%, #3A3A3A 82% 100%)" }}>
          <div className="size-12 rounded-full bg-ink flex items-center justify-center font-bold">82</div>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-sm">Strong CV</span>
          <span className="text-xs text-neutral-300">Example report</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["Excel", "Reconciliation", "Teamwork"].map((k) => (
          <span key={k} className="text-xs px-2.5 py-1 rounded-full bg-peach text-brand-dark font-medium">
            {k}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 text-xs">
        <span className="font-semibold text-brand-text">STRONGER BULLET</span>
        <span className="text-ink leading-relaxed">Reconciled monthly bank statements and flagged errors before audit.</span>
      </div>
    </div>
  );
}
