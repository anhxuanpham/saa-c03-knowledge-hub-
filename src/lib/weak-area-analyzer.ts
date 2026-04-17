import type { ExamDomain } from "@/data/notes";
import { EXAM_DOMAINS } from "@/data/notes";
import { notes } from "@/data/notes";

export interface DomainBreakdown {
  domain: ExamDomain;
  correct: number;
  total: number;
  percentage: number;
  status: "strong" | "needs-work" | "weak";
}

export interface WeakTopic {
  topic: string;
  domain: ExamDomain;
  wrongCount: number;
  totalInExam: number;
  relatedNotes: string[];
}

export interface RecommendedNote {
  slug: string;
  title: string;
  reason: string;
}

export interface WeakAreaReport {
  overallScore: number;
  scaledScore: number;
  passed: boolean;
  domainBreakdown: DomainBreakdown[];
  weakTopics: WeakTopic[];
  recommendedNotes: RecommendedNote[];
}

const PASSING_SCORE = 720;

export function analyzeWeakAreas(
  questions: { domain: ExamDomain; topic: string; answer: number; relatedNoteSlug?: string }[],
  userAnswers: (number | null)[]
): WeakAreaReport {
  const total = questions.length;
  const correct = questions.reduce(
    (acc, q, i) => acc + (userAnswers[i] === q.answer ? 1 : 0),
    0
  );
  const scaledScore = Math.round(100 + (correct / total) * 900);

  // Domain breakdown
  const domainMap = new Map<ExamDomain, { correct: number; total: number }>();
  questions.forEach((q, i) => {
    const entry = domainMap.get(q.domain) ?? { correct: 0, total: 0 };
    entry.total++;
    if (userAnswers[i] === q.answer) entry.correct++;
    domainMap.set(q.domain, entry);
  });

  const domainBreakdown: DomainBreakdown[] = ([1, 2, 3, 4] as ExamDomain[]).map((d) => {
    const s = domainMap.get(d) ?? { correct: 0, total: 0 };
    const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
    return {
      domain: d,
      correct: s.correct,
      total: s.total,
      percentage: pct,
      status: pct >= 80 ? "strong" : pct >= 60 ? "needs-work" : "weak",
    };
  });

  // Weak topics
  const topicMap = new Map<string, { count: number; total: number; domain: ExamDomain; noteSlugs: Set<string> }>();
  questions.forEach((q, i) => {
    const existing = topicMap.get(q.topic) ?? {
      count: 0,
      total: 0,
      domain: q.domain,
      noteSlugs: new Set<string>(),
    };
    existing.total++;
    if (userAnswers[i] !== q.answer) {
      existing.count++;
      if (q.relatedNoteSlug) existing.noteSlugs.add(q.relatedNoteSlug);
    }
    topicMap.set(q.topic, existing);
  });

  const weakTopics: WeakTopic[] = Array.from(topicMap.entries())
    .filter(([, data]) => data.count > 0)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5)
    .map(([topic, data]) => ({
      topic,
      domain: data.domain,
      wrongCount: data.count,
      totalInExam: data.total,
      relatedNotes: Array.from(data.noteSlugs),
    }));

  // Recommended notes
  const recommendedNotes: RecommendedNote[] = [];
  const seen = new Set<string>();
  for (const wt of weakTopics) {
    for (const slug of wt.relatedNotes) {
      if (seen.has(slug)) continue;
      seen.add(slug);
      const note = notes.find((n) => n.slug === slug);
      if (note) {
        recommendedNotes.push({
          slug,
          title: note.title,
          reason: `Bạn sai ${wt.wrongCount}/${wt.totalInExam} câu về ${wt.topic}`,
        });
      }
    }
  }

  return {
    overallScore: Math.round((correct / total) * 100),
    scaledScore,
    passed: scaledScore >= PASSING_SCORE,
    domainBreakdown,
    weakTopics,
    recommendedNotes: recommendedNotes.slice(0, 5),
  };
}

export function getDomainLabel(d: ExamDomain): string {
  return `D${d} · ${EXAM_DOMAINS[d].short}`;
}
