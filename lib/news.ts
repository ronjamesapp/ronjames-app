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
    why: "The campaign was approved Monday",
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
        q: "Should we run it again?",
        a: "Yes, on Tuesdays. Two of every three friends came to a Tuesday class, and that class still has room.",
        source: "Check-ins and campaign results",
      },
      {
        q: "What did it cost?",
        a: "Nine free weeks and no ads. I can put the numbers in Friday’s report.",
        source: "Campaign results",
      },
    ],
  },
  {
    id: "tuesday",
    from: "Front desk",
    when: "1 hour ago",
    title: "Tuesday 6 PM is almost full again",
    why: "Attendance is up three weeks in a row",
    roles: ["owner", "sales", "coach"],
    visual: { kind: "people", came: 14, of: 16 },
    questions: [
      {
        q: "Do we need a second class?",
        a: "Not yet. Try a waiting list for two weeks. If it reaches six people, open 7 PM.",
        source: "Class attendance",
      },
      {
        q: "Who has stopped coming?",
        a: "Two regulars, A-A-Ron and Bah-Lah-Kay. Both came every Tuesday until two weeks ago.",
        source: "Class attendance",
      },
    ],
  },
  {
    id: "podcast",
    from: "Industry",
    when: "This morning",
    title: "Podcast: why members stay past month three",
    why: "Your team talked about this on Monday",
    roles: ["owner", "marketing", "coach"],
    visual: { kind: "podcast", length: "24 minutes", start: "Start at 6:40" },
    questions: [
      {
        q: "Give me the short version",
        a: "People stay when a coach knows their name and their last lift. Your app already shows both at check-in.",
        source: "Podcast transcript",
      },
    ],
  },
  {
    id: "trials",
    from: "Sales",
    when: "Today",
    title: "Four trials end this week",
    why: "These are your trials",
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
        a: "Jay-Quellin. They came five times and asked about the yearly plan.",
        source: "Trials and check-ins",
      },
    ],
  },
  {
    id: "views",
    from: "Social",
    when: "Yesterday",
    title: "The warm-up clip passed 12,000 views",
    why: "Your post is growing fast",
    roles: ["marketing"],
    visual: { kind: "line", points: [4, 6, 5, 9, 15, 24, 31] },
    questions: [
      {
        q: "What should we post next?",
        a: "The cool-down, with the same coach. People asked for it in the comments.",
        source: "Post comments",
      },
    ],
  },
  {
    id: "knee",
    from: "Members",
    when: "Yesterday",
    title: "I joined because my coach remembered my knee.",
    why: "Three people said this in a month",
    roles: ["coach"],
    visual: { kind: "quote", by: "Dee-Nice, new member" },
    questions: [
      {
        q: "What should I do with this?",
        a: "Tell the other coaches on Monday. Notes about injuries already show at check-in, so everyone can do it.",
        source: "Member notes",
      },
    ],
  },
];
