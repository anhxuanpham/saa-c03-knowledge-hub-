import { notFound } from "next/navigation";
import { notes } from "@/data/notes";
import { NoteDetail } from "@/components/note-detail";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = notes.find((x) => x.slug === slug);
  return {
    title: n ? `${n.title} — AWS SAA-C03 Notes` : "Không tìm thấy ghi chú",
    description: n?.summary,
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = notes.findIndex((n) => n.slug === slug);
  if (idx < 0) notFound();
  const note = notes[idx];
  const prev = idx > 0 ? { slug: notes[idx - 1].slug, title: notes[idx - 1].title } : undefined;
  const next =
    idx < notes.length - 1
      ? { slug: notes[idx + 1].slug, title: notes[idx + 1].title }
      : undefined;

  return (
    <div className="mx-auto max-w-6xl">
      <NoteDetail note={note} prev={prev} next={next} />
    </div>
  );
}
