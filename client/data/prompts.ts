// Sample content. Replace with the author's own words before launch.
export type JournalPrompt = {
  chapter: string;
  title: string;
  guidance: string;
  count: string;
};

export const prompts: JournalPrompt[] = [
  {
    chapter: "Chapter I",
    title: "What helps you feel less alone today?",
    guidance:
      "Name one small thing, person, or place that brought you a little ease. There is no need to explain it perfectly.",
    count: "12 reflections",
  },
  {
    chapter: "Chapter II",
    title: "What would you like to set down for a moment?",
    guidance:
      "Write about one worry or task that has been taking up space. You can leave it here without solving it now.",
    count: "18 reflections",
  },
  {
    chapter: "Chapter III",
    title: "What has helped you through a quiet evening?",
    guidance:
      "Think of a small routine, a memory, or a kind word that made an evening feel softer.",
    count: "24 reflections",
  },
  {
    chapter: "Chapter IV",
    title: "What would you like to remember with care?",
    guidance:
      "Write about a moment, a person, or a part of yourself you want to keep close. A few words are enough.",
    count: "9 reflections",
  },
];
