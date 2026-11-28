import type { BuiltCV, CVReview, InterviewReport, InterviewTurn } from "./types";

// Sample responses used when no ANTHROPIC_API_KEY is set.

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function mockReview(hasJobAd: boolean): Promise<CVReview> {
  await pause(1200);
  return {
    score: 72,
    verdict: "Good, with room to grow",
    hasJobAd,
    jobMatch: hasJobAd ? 64 : 0,
    atsReadable: "pass",
    checks: [
      { label: "Impact in bullet points", status: "weak", note: "Most bullets describe duties, not results." },
      { label: "Length & format", status: "good", note: "Two pages, consistent dates." },
      { label: "Contact details", status: "ok", note: "Add a LinkedIn profile link." },
    ],
    missingKeywords: hasJobAd ? ["Financial reporting", "Reconciliation", "IFRS", "Pivot tables", "Stakeholders"] : [],
    bulletRewrites: [
      {
        before: "Responsible for helping with accounts.",
        after: "Reconciled monthly bank statements for [number] branch accounts during national service, reducing errors found at audit.",
      },
      {
        before: "Did customer service.",
        after: "Served an average of [number] customers a day at the front desk, resolving complaints and directing enquiries.",
      },
    ],
    topFixes: [
      "Rewrite duties as achievements with numbers.",
      "Add the keywords from the job ad you genuinely have.",
      "Move your skills section above education.",
    ],
  };
}

export async function mockBuild(input: { fullName: string; email: string; phone: string; location: string; withCoverLetter: boolean }): Promise<BuiltCV> {
  await pause(1500);
  const name = input.fullName || "Ama Mensah";
  return {
    fullName: name,
    headline: "Accounting graduate | Graduate Trainee — Finance",
    contact: { email: input.email || "ama@example.com", phone: input.phone || "024 000 0000", location: input.location || "Accra, Ghana", linkedin: "" },
    summary:
      "Detail-oriented accounting graduate with national service experience in a district finance office. Skilled in Excel, reconciliations and record keeping, and keen to grow in a structured graduate programme.",
    experience: [
      {
        role: "National Service Personnel — Accounts",
        organisation: "[District Assembly]",
        location: "Accra",
        dates: "[Month Year] – [Month Year]",
        bullets: [
          "Reconciled monthly bank statements and flagged discrepancies to the finance officer.",
          "Prepared payment vouchers and kept the expenditure register up to date.",
          "Spotted a duplicate payroll entry, which was corrected before payment.",
        ],
      },
    ],
    education: [{ qualification: "BSc Accounting", institution: "[University]", dates: "[Year] – [Year]", details: "Final-year project on [topic]." }],
    skills: ["Microsoft Excel (pivot tables, VLOOKUP)", "Bank reconciliation", "Record keeping", "Report writing", "Teamwork"],
    extras: [{ heading: "Volunteering", items: ["Treasurer, [Church or club] youth group"] }],
    coverLetter: input.withCoverLetter
      ? `Dear Hiring Manager,\n\nI am writing to apply for the Graduate Trainee — Finance role. During my national service in a district finance office I reconciled bank statements, prepared payment vouchers and caught a duplicate payroll entry before it was paid.\n\nI would welcome the chance to bring the same care to your team.\n\nYours faithfully,\n${name}`
      : "",
    checkBeforeSending: ["Fill in the dates and organisation names in [brackets].", "Add your LinkedIn link if you have one."],
  };
}

export async function mockFollowUp(turn: InterviewTurn): Promise<{ followUp: string }> {
  await pause(700);
  const short = turn.answer.trim().split(/\s+/).length < 40;
  return { followUp: short ? "Can you give me a specific example, and tell me what the result was?" : "" };
}

export async function mockReport(turns: InterviewTurn[]): Promise<InterviewReport> {
  await pause(1500);
  return {
    overall: 68,
    summary: "Clear and polite answers. Add specific results and numbers to sound more convincing.",
    skills: [
      { name: "Clarity", score: 8 },
      { name: "STAR structure", score: 6 },
      { name: "Relevance to the role", score: 7 },
      { name: "Evidence & results", score: 5 },
    ],
    perQuestion: turns.map((t, i) => ({
      question: t.question,
      score: [8, 7, 6, 7, 6][i % 5],
      wentWell: "You answered the question directly and stayed professional.",
      improve: "Finish with the result: what changed because of what you did?",
      strongerAnswer: "Use Situation, Task, Action, Result: set the scene in one sentence, say what you did, then give the outcome with a number if you can.",
    })),
    practiseNext: ["Prepare three STAR stories with measurable results.", "Research the company's recent news before the interview."],
  };
}
