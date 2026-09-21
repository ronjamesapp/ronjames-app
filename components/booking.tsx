// Booking section. Currently routes to Google Calendar appointment scheduling
// (Ron's existing setup). To swap to Cal.com later, just change BOOKING_URL.
//
// Configurable via env var so swapping providers is one Vercel setting:
//   NEXT_PUBLIC_BOOKING_URL = https://cal.com/ronjames  (when ready)

const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ||
  "https://calendar.app.google/i6K2Lf6yww6kE57Q8";

const SESSIONS = [
  {
    name: "Performance Pulse Check",
    duration: "15 min",
    blurb:
      "Short, sharp, impactful. A quick session to align on goals and explore measurable results that matter.",
    pace: "Fast",
  },
  {
    name: "Focused Expertise Chat",
    duration: "30 min",
    blurb:
      "No fluff, just action. Tackle a key challenge or opportunity with strategies designed to drive growth and results.",
    pace: "Tactical",
  },
  {
    name: "Growth Masterplan",
    duration: "45 min",
    blurb:
      "Deep work session on one specific marketing system, AIOS workflow, or growth bottleneck.",
    pace: "Deep",
  },
  {
    name: "Culture Fit Call",
    duration: "60 min",
    blurb:
      "How my marketing leadership drives growth and performance — for fractional engagements and longer-term partnerships.",
    pace: "Strategic",
  },
];

export default function Booking() {
  return (
    <div className="rounded-3xl bg-paper p-7 ring-1 ring-ink/10 sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Book a Session
      </p>
      <h3 className="mt-3 font-display text-3xl font-black tracking-tightish sm:text-4xl">
        Choose the session that matches your pace.
      </h3>
      <p className="mt-3 max-w-prose2 text-sm text-ink/65">
        Calendar updates in real time. All sessions are on Google Meet — invite
        and confirmation hit your inbox immediately.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SESSIONS.map((s) => (
          <a
            key={s.name}
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 rounded-2xl border border-ink/10 p-5 transition hover:border-ink hover:bg-ink hover:text-paper"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="text-base font-bold tracking-tight">{s.name}</h4>
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/50 group-hover:text-paper/70">
                {s.duration}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink/65 group-hover:text-paper/80">
              {s.blurb}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent group-hover:text-paper">
              {s.pace} →
            </p>
          </a>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
        <p className="text-xs text-ink/50">
          Powered by Google Calendar appointments. Times shown in your local
          timezone.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          See all times →
        </a>
      </div>
    </div>
  );
}
