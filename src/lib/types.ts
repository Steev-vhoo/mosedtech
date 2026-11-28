export type CheckStatus = "good" | "ok" | "weak";

export interface CVReview {
  score: number;
  verdict: string;
  hasJobAd: boolean;
  jobMatch: number;
  atsReadable: "pass" | "warning" | "fail";
  checks: { label: string; status: CheckStatus; note: string }[];
  missingKeywords: string[];
  bulletRewrites: { before: string; after: string }[];
  topFixes: string[];
}

export interface BuiltCV {
  fullName: string;
  headline: string;
  contact: { email: string; phone: string; location: string; linkedin: string };
  summary: string;
  experience: { role: string; organisation: string; location: string; dates: string; bullets: string[] }[];
  education: { qualification: string; institution: string; dates: string; details: string }[];
  skills: string[];
  extras: { heading: string; items: string[] }[];
  coverLetter: string;
  checkBeforeSending: string[];
}

export type TemplateId = "classic" | "modern" | "graduate";

export type QuestionCategory = "general" | "behavioural" | "technical" | "role-fit";

export interface InterviewPlan {
  jobTitle: string;
  questions: { text: string; category: QuestionCategory }[];
}

export interface InterviewTurn {
  question: string;
  answer: string;
  followUp?: string;
  followUpAnswer?: string;
}

export interface InterviewReport {
  overall: number;
  summary: string;
  skills: { name: string; score: number }[];
  perQuestion: { question: string; score: number; wentWell: string; improve: string; strongerAnswer: string }[];
  practiseNext: string[];
}

export const TRACKS = [
  { id: "general", label: "General / Any role" },
  { id: "banking", label: "Banking & Finance" },
  { id: "teaching", label: "Teaching (GES)" },
  { id: "tech", label: "IT & Tech" },
  { id: "ngo", label: "NGO & Development" },
  { id: "sales", label: "Sales & Customer Service" },
  { id: "health", label: "Healthcare Admin" },
  { id: "graduate", label: "Graduate Trainee / NSS" },
] as const;

export type TrackId = (typeof TRACKS)[number]["id"];
