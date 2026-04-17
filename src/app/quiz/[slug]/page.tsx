import { notFound } from "next/navigation";
import { quizSets } from "@/data/quiz";
import { QuizRunner } from "@/components/quiz-runner";

export function generateStaticParams() {
  return quizSets.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const q = quizSets.find((x) => x.slug === slug);
  return { title: q ? `${q.title} — Quiz` : "Quiz không tồn tại" };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const quiz = quizSets.find((q) => q.slug === slug);
  if (!quiz) notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <QuizRunner quiz={quiz} />
    </div>
  );
}
