import { courseChapters } from "@/data/course";
import type { Chapter } from "@/data/types";

export { courseChapters };
export type { Chapter };

function stripHtml(html: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

const CHAPTER_NOISE_PATTERNS = [
  "gioi thieu ve chung chi",
  "gioi thieu ve khoa hoc",
  "khoa hoc",
  "tong ket",
  "cho hoc vien",
  "exam preparation",
];

const LECTURE_NOISE_PATTERNS = [
  "thuc hanh",
  "hands-on",
  "hand-on",
  "hands on lab",
  "slide bai giang",
  "khoa hoc",
  "tong ket",
  "demo:",
  "luu y can doc",
  "luu y ve su dung",
  "luu y ve chon",
  "luu y truoc khi",
  "luu y mot so",
  "mot so luu y",
  "huong dan cai dat tao moi truong",
];

const LECTURE_NOISE_REGEX = [
  /-\s*p(hần)?\s*\d+$/i,
  /-\s*p\s*\d+$/i,
  /\bphan\s*\d+$/i,
  /-\s*gioi\s*thieu$/i,
];

function isChapterNoise(title: string) {
  const n = normalize(title);
  return CHAPTER_NOISE_PATTERNS.some((p) => n.includes(p));
}

function isLectureNoise(title: string) {
  const n = normalize(title);
  if (LECTURE_NOISE_PATTERNS.some((p) => n.includes(p))) return true;
  if (LECTURE_NOISE_REGEX.some((r) => r.test(n))) return true;
  return false;
}

const filteredChapters = courseChapters
  .filter((c) => !isChapterNoise(c.title))
  .map((c) => ({
    ...c,
    lectures: c.lectures.filter((l) => !isLectureNoise(l.title)),
  }))
  .filter((c) => c.lectures.length > 0);

export const roadmapChapters = filteredChapters.map((c, i) => ({
  id: c.id,
  slug: c.slug,
  order: i + 1,
  title: c.title,
  topics: c.lectures.map((l) => ({
    id: l.id,
    title: l.title,
    hint: stripHtml(l.description),
  })),
}));

export const totalChapters = roadmapChapters.length;
export const totalTopics = roadmapChapters.reduce(
  (a, c) => a + c.topics.length,
  0
);
