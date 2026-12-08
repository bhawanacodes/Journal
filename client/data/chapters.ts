// Sample content. Replace with the author's own words before launch.
export const bookArtwork = {
  window: {
    label: "Woman beside a window",
    src: "/images/cover-illustration-clean.png",
    alt: "A woman sitting quietly beside a sunlit window",
    width: 346,
    height: 226,
  },
  table: {
    label: "Opening note illustration",
    src: "/images/cover-illustration.jpg",
    alt: "A quiet table beside a window",
    width: 512,
    height: 286,
  },
} as const;

export type ArtworkId = keyof typeof bookArtwork;

export type Chapter = {
  id: string;
  label: string;
  title: string;
  prompt: string;
  paragraphs: string[];
  caption: string;
  artwork: ArtworkId | null;
};

export const chapters: Chapter[] = [
  {
    id: "chapter-1",
    label: "Chapter I",
    title: "A Place to Begin",
    prompt: "What helps you feel less alone today?",
    paragraphs: [
      "Some days begin before we feel ready. There may be a child to care for, work to finish, and a person you wish you could call. You do not have to make sense of everything at once.",
      "Grief can show up in ordinary moments. It can sit beside breakfast or return when the house gets quiet. You can miss someone and still find a small reason to smile.",
      "If you are raising a child on your own, the days can ask a lot of you. Your care matters, even when nobody sees the small things you do. Rest can wait for a quiet moment; it does not need to be earned.",
      "Tonight, let one thing be enough. A glass of water, a familiar song, or a few minutes of stillness can be a place to begin again.",
    ],
    caption: "A quiet corner at home.",
    artwork: null,
  },
  {
    id: "chapter-2",
    label: "Chapter II",
    title: "The Kitchen Floor",
    prompt: "What would you like to set down for a moment?",
    paragraphs: [],
    caption: "A table ready for a new day.",
    artwork: null,
  },
  {
    id: "chapter-3",
    label: "Chapter III",
    title: "The Weight of the Quiet Rooms",
    prompt: "What has helped you through a quiet evening?",
    paragraphs: [
      "Some evenings are long. The dishes are done, the lights are low, and your thoughts have more room to speak. If you are the only adult awake, it can feel like there is a lot to hold.",
      "A child sleeping nearby may bring comfort and another kind of worry. You can love your child deeply and still feel tired. Both things can be true on the same night.",
      "Grief does not follow a tidy schedule. It may return when you least expect it, or rest quietly for a while. You do not have to judge how it arrives.",
      "Before the day ends, notice one thing you did with care. It may be small. It still counts.",
    ],
    caption: "A quiet kitchen after a long day.",
    artwork: "window",
  },
  {
    id: "chapter-4",
    label: "Chapter IV",
    title: "Small Mercies",
    prompt: "What would you like to remember with care?",
    paragraphs: [],
    caption: "A little light at the end of the day.",
    artwork: null,
  },
];
