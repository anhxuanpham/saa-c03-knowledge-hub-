import { notFound } from "next/navigation";
import { decks, ALL_CARDS } from "@/data/flashcards";
import { FlashcardRunner } from "@/components/flashcard-runner";

export function generateStaticParams() {
  return [{ deck: "all" }, ...decks.map((d) => ({ deck: d.slug }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ deck: string }>;
}) {
  const { deck } = await params;
  if (deck === "all") return { title: "Tất cả flashcards — AWS SAA-C03" };
  const d = decks.find((x) => x.slug === deck);
  return { title: d ? `${d.title} — Flashcards` : "Flashcards" };
}

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deck: string }>;
}) {
  const { deck } = await params;
  if (deck === "all") {
    return (
      <div className="mx-auto max-w-3xl">
        <FlashcardRunner
          title="Toàn bộ flashcards"
          summary="Tất cả deck trộn lẫn. Lịch due ưu tiên thẻ đã đến hạn, rồi thẻ mới."
          cards={ALL_CARDS}
        />
      </div>
    );
  }
  const d = decks.find((x) => x.slug === deck);
  if (!d) return notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <FlashcardRunner title={d.title} summary={d.summary} cards={d.cards} />
    </div>
  );
}
