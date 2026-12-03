/**
 * CISSP exam strategies shown by the croissant coach. Paraphrased from "Proven CISSP Exam
 * Strategies" (Rob Witcher and John Berti, Destination Certification), with the page each comes
 * from. Not reproduced verbatim; read the guide itself for the full context.
 */
export type TipKind = "read" | "mindset" | "expect" | "pattern" | "examday";

export interface StrategyTip {
  id: string;
  kind: TipKind;
  text: string;
  page: number;
  /** Where the tip comes from, when it isn't the Destination Certification guide. */
  source?: string;
}

export const STRATEGY_SOURCE = "Proven CISSP Exam Strategies — Destination Certification";

/** Dion Training "ISC2 CISSP Course Notes" (Section 1 exam strategies) and its study-mistakes guide, paraphrased. */
export const DION_SOURCE = "Dion Training CISSP Course Notes";
const dion = (id: string, kind: TipKind, page: number, text: string): StrategyTip => ({ id, kind, page, text, source: DION_SOURCE });

export const KIND_LABEL: Record<TipKind, string> = {
  read: "Read the question",
  mindset: "CISSP mindset",
  expect: "What to expect",
  pattern: "Question pattern",
  examday: "Exam day",
};

export const STRATEGY_TIPS: StrategyTip[] = [
  { id: "r3", kind: "read", page: 4, text: "Slow down. Read every question at least three times; this isn't a speed-reading exam." },
  { id: "kw", kind: "read", page: 4, text: "Pick out the keywords first. They point at the best answer." },
  { id: "simplify", kind: "read", page: 4, text: "Strip the scenario down to what's actually being asked and drop the extra detail." },
  { id: "qual", kind: "read", page: 4, text: "Hunt for qualifiers: BEST, FIRST, MOST, LEAST, EXCEPT, NOT, ALL. One word can flip the question." },
  { id: "noassume", kind: "read", page: 4, text: "Don't add facts or assumptions. Everything you need is already in the question." },
  { id: "mustbe", kind: "read", page: 4, text: "Before looking at the options, ask yourself: what does the answer have to be?" },
  { id: "cover", kind: "read", page: 4, text: "Cover the options until you know what you're looking for. Three of the four are designed to tempt you." },
  { id: "confirm", kind: "read", page: 4, text: "After you pick, check it really BEST meets every condition in the question." },
  { id: "ceo", kind: "mindset", page: 4, text: "Think like a CEO or a risk advisor. How would senior management answer this?" },
  { id: "thinker", kind: "mindset", page: 4, text: "You're a thinker, not a fixer: think first, act second." },
  { id: "endgame", kind: "mindset", page: 4, text: "Think end game, not the quick fix in front of you." },
  { id: "encompass", kind: "mindset", page: 5, text: "If one answer covers the others, the broader one is usually right." },
  { id: "early", kind: "mindset", page: 5, text: "Security goes in as early as possible. Bolting it on later costs more and works worse." },
  { id: "policy", kind: "mindset", page: 5, text: "An option built on policy is very often the right one." },
  { id: "safety", kind: "mindset", page: 5, text: "Human safety always comes first. No exceptions." },
  { id: "apply", kind: "mindset", page: 5, text: "Learn concepts well enough to apply them to messy scenarios; definitions alone won't carry you." },
  { id: "tech", kind: "mindset", page: 5, text: "The exam isn't deeply technical, but understand the technology behind each concept." },
  { id: "confident", kind: "mindset", page: 5, text: "If you've prepared properly, go in confident and optimistic." },
  { id: "dnd", kind: "expect", page: 3, text: "Drag-and-drop items have no partial credit: every pairing must be right." },
  { id: "unknown", kind: "expect", page: 3, text: "You'll meet topics you never studied. Don't let it rattle you; the strategies still find the best answer." },
  { id: "cat", kind: "expect", page: 3, text: "CAT is good at finding weak areas. Several questions on one topic in a row is normal; stay calm." },
  { id: "ownexam", kind: "expect", page: 3, text: "Treat each question as its own exam. There's no marking for review and no going back." },
  { id: "gov", kind: "pattern", page: 6, text: "Governance beats technology: aligning security with business objectives and risk appetite outranks buying a tool." },
  { id: "except", kind: "pattern", page: 7, text: "EXCEPT questions: three options strengthen governance. Find the one that weakens independent assurance or accountability." },
  { id: "next", kind: "pattern", page: 8, text: "Risk acknowledged by management? The NEXT step is a risk treatment plan so leadership can decide." },
  { id: "most", kind: "pattern", page: 8, text: "MOST comprehensive usually means the program-level answer with governance and a feedback loop, not a single process or metric." },
  { id: "psp", kind: "pattern", page: 9, text: "Policy → standards → procedures. Inconsistent teams with a policy in place? The standard comes FIRST." },
  { id: "accepted", kind: "pattern", page: 10, text: "Accepted risk isn't done: monitor it, track compensating controls and re-evaluate before the acceptance expires." },
  { id: "breakglass", kind: "pattern", page: 10, text: "Urgent privileged access still needs a formal break-glass approval, least privilege, a time limit and full monitoring." },
  { id: "contain", kind: "pattern", page: 11, text: "Data actively leaving the building? Contain FIRST, then investigate, eradicate, recover and notify." },
  { id: "schedule", kind: "examday", page: 5, text: "Book your exam for the time of day you think best: mornings for morning people." },
  { id: "food", kind: "examday", page: 5, text: "Exam day: eat normally but light, and stay hydrated." },
  { id: "warmup", kind: "examday", page: 5, text: "Warm up with 10–15 practice questions before you start, like an athlete before a race." },
  { id: "sleep", kind: "examday", page: 5, text: "The sleep that matters most is two nights before the exam." },
  { id: "pep", kind: "examday", page: 5, text: "Give yourself a pep talk: remember the hours you've put in and the people backing you. You've got this." },
  /* ---- Risk manager, not a tech (Dion Training, Section 1) ---- */
  dion("riskmgr", "mindset", 13, "Ask yourself: am I reacting like a tech or responding like a risk manager? Pick the answer that reduces the most risk to the organization."),
  dion("notjob", "mindset", 14, "Answer from ISC2's risk view and policy, not from how your current job does it. Real-world habits are a top reason people fail."),
  dion("techserves", "mindset", 13, "We use technology to manage risk, not the other way round. Business goal first, then the control that serves it."),
  dion("leader", "mindset", 14, "It's a leadership and risk management exam, not a security admin exam. Lead the program; don't fix the box."),
  dion("approval", "pattern", 164, "Found a vulnerability? Validate it, then fix it through change control with management approval, even when the fix looks obvious."),
  dion("lifefirst", "pattern", 196, "Any scenario with people in it: human life and safety comes first, before data, systems or recovery."),
  dion("reportlater", "pattern", 190, "Incident questions: contain and analyse before you issue definitive reports. Guesses given to leadership become liabilities."),
  dion("costrule", "pattern", 30, "A control should never cost more than the asset or loss it protects. If it does, look at a cheaper control, transfer or acceptance."),
  dion("best1", "read", 14, "Several answers can be correct; only one is BEST: the one closest to best practice that reduces the most risk."),
  dion("eliminate", "read", 15, "Process of elimination first. Rule out two answers with confidence and you're at 50/50."),
  dion("80s", "expect", 15, "Practise at about 80 seconds a question. Stuck past 2 minutes on the real exam? Eliminate, make your best guess and move on: there's no penalty for guessing."),
  dion("wrongok", "mindset", 14, "Missed a practice question? Don't defend your answer. Ask why the right one is better: that gap is the mindset you're building."),
  dion("aijudgment", "mindset", 14, "AI tools can explain concepts but are poor judges of CISSP answers. Make the call yourself, the way a security leader would."),
  dion("arrive", "examday", 15, "Sleep well, arrive 10–15 minutes early with government ID, and take short breaks if you need them."),
];

/** Qualifier-specific nudges, shown when the current question uses one. */
export const QUALIFIER_TIPS: { re: RegExp; label: string; text: string; page: number }[] = [
  { re: /\b(EXCEPT|NOT|LEAST)\b/, label: "EXCEPT / NOT / LEAST", text: "This flips the question: three options are true. Find the odd one out, and re-read the stem before you commit.", page: 7 },
  { re: /\b(FIRST|NEXT|INITIAL(?:LY)?)\b/, label: "FIRST / NEXT", text: "Order of operations: governance before technology, policy → standards → procedures, contain before you investigate.", page: 9 },
  { re: /\b(MOST|BEST|GREATEST|PRIMARY)\b/, label: "BEST / MOST", text: "Several answers are true. Pick the one that encompasses the others and that a CEO or risk advisor would choose.", page: 8 },
];
