// Example posts for the News section on the home page.
// One made-up studio. The people and numbers are samples, and the page says so.

export type Role = "owner" | "sales" | "marketing" | "coach";

export type NewsPost = {
  id: string;
  from: string;
  when: string;
  title: string;
  why: string;
  roles: Role[];
  visual:
    | { kind: "picture"; src: string; alt: string }
    | { kind: "people"; came: number; of: number }
    | { kind: "podcast"; length: string; start: string }
    | { kind: "quote"; by: string }
    | { kind: "line"; points: number[] }
    | { kind: "bars"; rows: [string, number][] };
  stats?: [string, string][];
  questions: { q: string; a: string; source: string }[];
};

export const ROLES_IN_NEWS: { id: Role; label: string }[] = [
  { id: "owner", label: "Owner" },
  { id: "sales", label: "Sales" },
  { id: "marketing", label: "Marketing" },
  { id: "coach", label: "Coach" },
];

export const NEWS_POSTS: NewsPost[] = [
  {
    id: "friends",
    from: "Marketing",
    when: "20 minutes ago",
    title: "The bring-a-friend week is working",
    why: "Here because the campaign was approved Monday.",
    roles: ["owner", "sales", "marketing"],
    visual: {
      kind: "picture",
      src: "/work/studio-site.webp",
      alt: "Example studio website",
    },
    stats: [
      ["31", "friends came"],
      ["9", "joined"],
    ],
    questions: [
      {
        q: "Which day worked best?",
        a: "Tuesday. 21 of the 31 friends came to a Tuesday class.",
        source: "Check-ins",
      },
      {
        q: "What did it cost?",
        a: "Nine free weeks. No ad money was spent.",
        source: "Campaign plan",
      },
    ],
  },
  {
    id: "tuesday",
    from: "Front desk",
    when: "1 hour ago",
    title: "Tuesday 6 PM is almost full again",
    why: "Here because it is almost full.",
    roles: ["owner", "sales", "coach"],
    visual: { kind: "people", came: 14, of: 16 },
    questions: [
      {
        q: "How does that compare?",
        a: "Last Tuesday had 11 at this time. It has gone up three weeks in a row.",
        source: "Class bookings",
      },
      {
        q: "Who has stopped coming?",
        a: "Two regulars, A-A-Ron and Bah-Lah-Kay. Both came every Tuesday until two weeks ago.",
        source: "Check-ins",
      },
    ],
  },
  {
    id: "podcast",
    from: "Industry",
    when: "This morning",
    title: "Podcast: why members stay past month three",
    why: "Here because your manager picked it.",
    roles: ["owner", "marketing", "coach"],
    visual: { kind: "podcast", length: "24 minutes", start: "Start at 6:40" },
    questions: [
      {
        q: "Why does this matter to us?",
        a: "Six members left in their third month this winter. Your manager picked this after Monday’s meeting.",
        source: "Member records and your manager’s note",
      },
    ],
  },
  {
    id: "trials",
    from: "Sales",
    when: "Today",
    title: "Four trials end this week",
    why: "Here because these are your trials.",
    roles: ["sales"],
    visual: {
      kind: "bars",
      rows: [
        ["Ready to join", 2],
        ["Not sure", 1],
        ["Went quiet", 1],
      ],
    },
    questions: [
      {
        q: "Who do I call first?",
        a: "Jay-Quellin. Their trial ends tomorrow, and they came five times.",
        source: "Trials and check-ins",
      },
    ],
  },
  {
    id: "views",
    from: "Social",
    when: "Yesterday",
    title: "The warm-up clip passed 12,000 views",
    why: "Numbers typed in yesterday. Here because it is new in Marketing.",
    roles: ["marketing"],
    visual: { kind: "line", points: [4, 6, 5, 9, 15, 24, 31] },
    questions: [
      {
        q: "How did it do next to our other posts?",
        a: "Best this month. The next one has 9,180 views.",
        source: "Numbers typed in by the team",
      },
    ],
  },
  {
    id: "knee",
    from: "Members",
    when: "Yesterday",
    title: "I joined because my coach remembered my knee.",
    why: "Here because it is a new review.",
    roles: ["coach"],
    visual: { kind: "quote", by: "Dee-Nice, new member" },
    questions: [
      {
        q: "Have others said this?",
        a: "Three reviews this month name a coach. Two of them name the same one.",
        source: "Reviews",
      },
    ],
  },
];
