// Sample content. Replace with the author's own words before launch.
export type Story = {
  id: string;
  reader: string;
  date: string;
  text: string;
  feelCount: number;
  careCount: number;
};

export const stories: Story[] = [
  {
    id: "story-1",
    reader: "Mina",
    date: "October 12, 2026",
    text: "Some evenings the house feels too quiet after my son is asleep. I make tea and sit by the window until the feeling passes a little.",
    feelCount: 84,
    careCount: 142,
  },
  {
    id: "story-2",
    reader: "Anonymous reader",
    date: "October 18, 2026",
    text: "I miss the person I used to call when the day was hard. I am learning that missing them and getting through the day can both be true.",
    feelCount: 129,
    careCount: 210,
  },
  {
    id: "story-3",
    reader: "Leah",
    date: "October 23, 2026",
    text: "Being the only parent at school pickup can feel lonely. My daughter waved at me today, and for a moment I felt less alone.",
    feelCount: 96,
    careCount: 185,
  },
  {
    id: "story-4",
    reader: "Sam",
    date: "October 29, 2026",
    text: "I still reach for my sister's number when something funny happens. Today I told the story out loud anyway, and it helped me feel close to her.",
    feelCount: 67,
    careCount: 94,
  },
  {
    id: "story-5",
    reader: "Nora",
    date: "November 2, 2026",
    text: "I do not have to make every day a good day. Some days, making dinner and sitting with my child is enough.",
    feelCount: 73,
    careCount: 118,
  },
  {
    id: "story-6",
    reader: "Anonymous reader",
    date: "November 6, 2026",
    text: "The first holiday without my partner was hard. We lit a small candle at home and talked about one kind memory.",
    feelCount: 101,
    careCount: 163,
  },
  {
    id: "story-7",
    reader: "Ivy",
    date: "November 10, 2026",
    text: "I am raising two kids and learning to ask for help with small things. A neighbor brought groceries this week, and I let that be enough.",
    feelCount: 58,
    careCount: 109,
  },
  {
    id: "story-8",
    reader: "Anonymous reader",
    date: "November 14, 2026",
    text: "I miss my dad in ordinary moments, like when I pass his favorite fruit at the shop. I carry that love with me while I keep going.",
    feelCount: 92,
    careCount: 147,
  },
];
