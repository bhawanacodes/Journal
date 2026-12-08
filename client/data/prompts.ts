// Sample content. Replace with the author's own words before launch.
import { chapters } from "@/data/chapters";
import { closing, resolveChapter, type Reader } from "@/features/book/edition";

const sampleDetails: Record<string, { guidance: string; sampleCount: number }> =
  {
    "chapter-1": {
      guidance:
        "Name one small thing, person, or place that brought you a little ease. There is no need to explain it perfectly.",
      sampleCount: 12,
    },
    "chapter-2": {
      guidance:
        "Write about one worry or task that has been taking up space. You can leave it here without solving it now.",
      sampleCount: 18,
    },
    "chapter-3": {
      guidance:
        "Think of a small routine, a memory, or a kind word that made an evening feel softer.",
      sampleCount: 24,
    },
    "chapter-4": {
      guidance:
        "Write about a moment, a person, or a part of yourself you want to keep close. A few words are enough.",
      sampleCount: 9,
    },
  };

export type JournalPrompt = {
  id: string;
  chapter: string;
  title: string;
  guidance?: string;
  sampleCount?: number;
};

export function readerPrompts(reader: Reader): JournalPrompt[] {
  return [
    ...chapters.map((original) => {
      const { id, label, prompt } = resolveChapter(original, reader);
      return { id, chapter: label, title: prompt, ...sampleDetails[id] };
    }),
    {
      id: closing.id,
      chapter: "Closing",
      title: closing.prompt,
      guidance:
        "Choose a thought, a memory, or a small thing you want to keep.",
    },
  ];
}
