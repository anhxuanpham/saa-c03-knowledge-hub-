const fs = require("fs");
const path = require("path");

const chapters = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "course-structured.json"), "utf8")
);

function slugify(t) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const seenChapter = {};
const out = chapters.map((c, ci) => {
  let cSlug = slugify(c.title).slice(0, 80) || "chapter";
  if (seenChapter[cSlug]) cSlug = cSlug + "-" + ci;
  seenChapter[cSlug] = true;
  const lSeen = {};
  return {
    id: c.id,
    order: ci + 1,
    slug: cSlug,
    title: c.title,
    description: c.description,
    lectures: c.lectures.map((l, li) => {
      let slug = slugify(l.title).slice(0, 80) || "lecture";
      if (lSeen[slug]) slug = slug + "-" + li;
      lSeen[slug] = true;
      return {
        id: l.id,
        order: li + 1,
        slug,
        title: l.title,
        description: l.description,
        assetType: l.asset_type,
        isFree: l.is_free,
        isPublished: l.is_published,
      };
    }),
  };
});

const header =
  "// Auto-generated from course outline JSON. Do not edit manually.\n" +
  "import type { Chapter } from './types';\n\n";

const body =
  "export const courseChapters: Chapter[] = " +
  JSON.stringify(out, null, 2) +
  ";\n";

const outPath = path.join(__dirname, "..", "src", "data", "course.ts");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, header + body);
console.log(
  "Wrote",
  outPath,
  "chapters:",
  out.length,
  "lectures:",
  out.reduce((a, c) => a + c.lectures.length, 0)
);
