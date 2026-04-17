import { notes, type Note } from "@/data/notes";
import { quizSets, type QuizSet } from "@/data/quiz";
import { decks, type FlashcardDeck } from "@/data/flashcards";

export interface RelatedContent {
  quizzes: { slug: string; title: string }[];
  flashcardDecks: { slug: string; title: string }[];
}

/** Find quizzes and flashcard decks related to a note */
export function getRelatedContent(note: Note): RelatedContent {
  const quizzes: { slug: string; title: string }[] = [];
  const flashcardDecksResult: { slug: string; title: string }[] = [];

  // Use explicit links first
  if (note.relatedQuizSlugs?.length) {
    for (const slug of note.relatedQuizSlugs) {
      const qs = quizSets.find((q) => q.slug === slug);
      if (qs) quizzes.push({ slug: qs.slug, title: qs.title });
    }
  }

  if (note.relatedFlashcardDecks?.length) {
    for (const slug of note.relatedFlashcardDecks) {
      const dk = decks.find((d) => d.slug === slug);
      if (dk) flashcardDecksResult.push({ slug: dk.slug, title: dk.title });
    }
  }

  // If no explicit links, find by matching: quiz questions that reference this note
  if (quizzes.length === 0) {
    for (const qs of quizSets) {
      const hasLink = qs.questions.some((q) => q.relatedNoteSlug === note.slug);
      if (hasLink) quizzes.push({ slug: qs.slug, title: qs.title });
    }
  }

  // If no explicit links, find flashcard decks that reference this note
  if (flashcardDecksResult.length === 0) {
    for (const dk of decks) {
      const hasLink = dk.cards.some((c) => c.relatedNoteSlug === note.slug);
      if (hasLink) flashcardDecksResult.push({ slug: dk.slug, title: dk.title });
    }
  }

  return { quizzes, flashcardDecks: flashcardDecksResult };
}

/** Get note title by slug */
export function getNoteTitle(slug: string): string | undefined {
  return notes.find((n) => n.slug === slug)?.title;
}

/** Find notes related to a topic string */
export function findNotesForTopic(topic: string): { slug: string; title: string }[] {
  const lower = topic.toLowerCase();
  return notes
    .filter(
      (n) =>
        n.tags.some((t) => t.toLowerCase().includes(lower)) ||
        n.title.toLowerCase().includes(lower) ||
        n.topic.toLowerCase().includes(lower)
    )
    .map((n) => ({ slug: n.slug, title: n.title }));
}
