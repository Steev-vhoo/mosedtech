import type { QuestionCategory, TrackId } from "./types";

type Q = { text: string; category: QuestionCategory };

const general: Q[] = [
  { text: "Tell me about yourself.", category: "general" },
  { text: "Why do you want to work for this organisation?", category: "role-fit" },
  { text: "Why should we hire you over the other candidates?", category: "role-fit" },
  { text: "What are your greatest strengths?", category: "general" },
  { text: "What is one weakness you are working on, and how?", category: "general" },
  { text: "Where do you see yourself in five years?", category: "general" },
  { text: "Walk me through your CV and the choices you made along the way.", category: "general" },
  { text: "What do you know about our company and what we do?", category: "role-fit" },
  { text: "What are your salary expectations?", category: "general" },
  { text: "Why are you leaving your current role (or national service post)?", category: "general" },
  { text: "How would your previous supervisor or lecturer describe you?", category: "general" },
  { text: "What motivates you to do your best work?", category: "general" },
  { text: "How do you handle criticism of your work?", category: "behavioural" },
  { text: "Do you have any questions for us?", category: "general" },
  { text: "Tell me about a time you worked as part of a team to achieve a goal.", category: "behavioural" },
  { text: "Describe a time you disagreed with a colleague. How did you resolve it?", category: "behavioural" },
  { text: "Tell me about a time you failed. What did you learn?", category: "behavioural" },
  { text: "Give an example of a time you worked under pressure to meet a deadline.", category: "behavioural" },
  { text: "Describe a time you showed leadership without being the official leader.", category: "behavioural" },
  { text: "Tell me about a time you had to learn something new very quickly.", category: "behavioural" },
  { text: "Describe a situation where you went beyond what was expected of you.", category: "behavioural" },
  { text: "Tell me about a time you had to manage several tasks at once. How did you prioritise?", category: "behavioural" },
  { text: "Describe a time you made a mistake at work or school. How did you handle it?", category: "behavioural" },
  { text: "Tell me about a time you had to deal with a difficult person.", category: "behavioural" },
  { text: "Give an example of a problem you solved creatively.", category: "behavioural" },
  { text: "Tell me about a time you had to adapt to a big change.", category: "behavioural" },
];

const banking: Q[] = [
  { text: "Why do you want a career in banking?", category: "role-fit" },
  { text: "What do you understand about the current state of Ghana's banking sector?", category: "technical" },
  { text: "How would you explain the difference between a current account and a savings account to a customer?", category: "technical" },
  { text: "What is KYC and why is it important?", category: "technical" },
  { text: "How would you handle a customer who is angry about a failed transfer?", category: "behavioural" },
  { text: "Tell me about a time you found an error in figures or records. What did you do?", category: "behavioural" },
  { text: "What would you do if a colleague asked you to bypass a procedure to help a customer?", category: "behavioural" },
  { text: "How do you think mobile money has changed banking in Ghana?", category: "technical" },
  { text: "Explain what a bank reconciliation is.", category: "technical" },
  { text: "How would you meet a monthly sales target for new accounts?", category: "role-fit" },
  { text: "What does integrity mean to you in a financial role?", category: "role-fit" },
  { text: "Tell me about a time you handled confidential information.", category: "behavioural" },
  { text: "How do you stay accurate when doing repetitive work?", category: "behavioural" },
];

const teaching: Q[] = [
  { text: "Why do you want to be a teacher?", category: "role-fit" },
  { text: "How would you prepare a lesson note for a class you have never taught?", category: "technical" },
  { text: "How do you manage a large class with mixed abilities?", category: "technical" },
  { text: "What would you do with a learner who keeps disrupting the class?", category: "behavioural" },
  { text: "How do you assess whether learners have understood a lesson?", category: "technical" },
  { text: "What do you know about the Common Core Programme and the standards-based curriculum?", category: "technical" },
  { text: "How would you teach with limited teaching and learning materials?", category: "technical" },
  { text: "How would you work with parents who are not involved in their child's learning?", category: "behavioural" },
  { text: "Tell me about a time you helped someone understand something difficult.", category: "behavioural" },
  { text: "Would you accept a posting to a rural area? Why?", category: "role-fit" },
  { text: "How would you use ICT in your teaching?", category: "technical" },
  { text: "How do you handle a learner who is falling behind?", category: "behavioural" },
  { text: "What does the teacher's code of conduct mean to you?", category: "role-fit" },
];

const tech: Q[] = [
  { text: "Tell me about a technical project you are proud of.", category: "technical" },
  { text: "How do you approach debugging a problem you have never seen before?", category: "technical" },
  { text: "Explain a technical concept to me as if I were a non-technical customer.", category: "technical" },
  { text: "How do you keep your technical skills up to date?", category: "role-fit" },
  { text: "Tell me about a time a project did not go to plan. What happened?", category: "behavioural" },
  { text: "How do you decide between building something quickly and building it properly?", category: "technical" },
  { text: "How do you work with people who are not technical, such as sales or finance teams?", category: "behavioural" },
  { text: "What tools or languages are you most comfortable with, and why?", category: "technical" },
  { text: "How would you design a simple system for a school to record fees paid?", category: "technical" },
  { text: "How do you make sure your work is secure and protects users' data?", category: "technical" },
  { text: "Tell me about a time you received feedback on your code or work.", category: "behavioural" },
  { text: "How would you support a user who says 'the system is not working'?", category: "behavioural" },
  { text: "What interests you about working in tech in Ghana right now?", category: "role-fit" },
];

const ngo: Q[] = [
  { text: "Why do you want to work in the development sector?", category: "role-fit" },
  { text: "What do you know about our programmes and the communities we serve?", category: "role-fit" },
  { text: "How would you build trust with a community you are new to?", category: "behavioural" },
  { text: "Tell me about a time you worked with limited resources.", category: "behavioural" },
  { text: "How would you collect and report data from a field activity?", category: "technical" },
  { text: "What is monitoring and evaluation, and why does it matter?", category: "technical" },
  { text: "How do you handle working with partners who have different priorities?", category: "behavioural" },
  { text: "Tell me about a report or proposal you have written.", category: "technical" },
  { text: "How would you ensure safeguarding of children or vulnerable people in a project?", category: "technical" },
  { text: "Describe a time you had to travel or work in a difficult environment.", category: "behavioural" },
  { text: "How do you stay motivated when results take a long time to show?", category: "role-fit" },
  { text: "How would you handle a donor deadline that conflicts with field realities?", category: "behavioural" },
];

const sales: Q[] = [
  { text: "Sell me this pen.", category: "technical" },
  { text: "How do you handle a customer who says your product is too expensive?", category: "behavioural" },
  { text: "Tell me about a time you turned an unhappy customer into a satisfied one.", category: "behavioural" },
  { text: "How do you find new customers?", category: "technical" },
  { text: "How do you deal with rejection?", category: "behavioural" },
  { text: "What does excellent customer service look like to you?", category: "role-fit" },
  { text: "Tell me about a target you achieved. How did you do it?", category: "behavioural" },
  { text: "How would you handle a customer who is shouting at you in public?", category: "behavioural" },
  { text: "How do you keep track of customers and follow-ups?", category: "technical" },
  { text: "How do you balance speed and quality when serving many customers?", category: "behavioural" },
  { text: "Why are you a good fit for a customer-facing role?", category: "role-fit" },
  { text: "What would you do if you could not answer a customer's question?", category: "behavioural" },
];

const health: Q[] = [
  { text: "Why do you want to work in a healthcare setting?", category: "role-fit" },
  { text: "How would you protect patient confidentiality?", category: "technical" },
  { text: "How would you handle a patient's relative who is upset about waiting time?", category: "behavioural" },
  { text: "What do you know about the NHIS and how patients use it?", category: "technical" },
  { text: "Tell me about a time you had to stay calm in a stressful situation.", category: "behavioural" },
  { text: "How do you make sure records are accurate and complete?", category: "technical" },
  { text: "How would you prioritise when several patients need help at once?", category: "behavioural" },
  { text: "Describe your experience with data entry or hospital systems.", category: "technical" },
  { text: "How would you handle a mistake in a patient's file?", category: "behavioural" },
  { text: "What does respectful care mean to you?", category: "role-fit" },
  { text: "How do you work with doctors, nurses and other staff as a team?", category: "behavioural" },
];

const graduate: Q[] = [
  { text: "What did you learn during your national service?", category: "general" },
  { text: "How has your degree prepared you for this role?", category: "role-fit" },
  { text: "Tell me about your final-year project.", category: "technical" },
  { text: "What leadership roles did you hold at school or university?", category: "behavioural" },
  { text: "Why should we choose you if you have little work experience?", category: "role-fit" },
  { text: "Tell me about a time you balanced studies with other responsibilities.", category: "behavioural" },
  { text: "Which of your courses did you enjoy most, and why?", category: "general" },
  { text: "What do you expect to gain from a graduate trainee programme?", category: "role-fit" },
  { text: "Tell me about a group project where something went wrong.", category: "behavioural" },
  { text: "Would you be willing to relocate to any region in Ghana?", category: "role-fit" },
  { text: "What is something you taught yourself outside the classroom?", category: "behavioural" },
  { text: "How do you handle tasks you find boring?", category: "behavioural" },
];

export const QUESTION_BANK: Record<TrackId, Q[]> = {
  general,
  banking,
  teaching,
  tech,
  ngo,
  sales,
  health,
  graduate,
};

export const QUESTION_COUNT = Object.values(QUESTION_BANK).reduce((n, qs) => n + qs.length, 0);

// The opening question plus a mix from the track and general behavioural questions.
export function sampleQuestions(track: TrackId, count: number): Q[] {
  const shuffle = <T,>(xs: T[]) => [...xs].sort(() => Math.random() - 0.5);
  const opener = general[0];
  const trackQs = track === "general" ? [] : shuffle(QUESTION_BANK[track]);
  const behavioural = shuffle(general.filter((q) => q.category === "behavioural"));
  const others = shuffle(general.slice(1).filter((q) => q.category !== "behavioural"));
  const picked: Q[] = [opener];
  const pools = [trackQs, behavioural, trackQs, others];
  let i = 0;
  while (picked.length < count && pools.some((p) => p.length)) {
    const q = pools[i % pools.length].shift();
    if (q && !picked.includes(q)) picked.push(q);
    i++;
  }
  return picked;
}
