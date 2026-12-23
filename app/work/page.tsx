import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Desktop, Phone } from "@/components/device";
import { BUSINESS, PILLARS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Work: Apps and Marketing",
  description:
    "Apps and marketing by Ronzo Marketing Group Inc: retreat planning, fitness studios, construction, home services, barbershops and online coaches.",
  alternates: { canonical: "/work" },
};

type Shot = { src: string; alt: string };

const BUILDS: {
  id: string;
  title: string;
  made: string;
  body: string;
  note: string;
  desktop: Shot;
  phones: Shot[];
}[] = [
  {
    id: "retreat-haus",
    title: "Retreat Haus",
    made: "Website and web app for desktop and phone",
    body: "Organizers plan the schedule, invite people and answer requests from one dashboard. Guests see their itinerary, send meal preferences and hear about changes on their phone. Staff see only what is assigned to them.",
    note: "Shown with a made-up retreat and made-up people.",
    desktop: {
      src: "/work/retreat-dashboard.webp",
      alt: "Retreat Haus organizer dashboard with guests confirmed, today's schedule and items that need attention",
    },
    phones: [
      {
        src: "/work/retreat-itinerary.webp",
        alt: "Guest itinerary on a phone with a notice that a Pilates class has moved",
      },
      {
        src: "/work/retreat-updates.webp",
        alt: "Guest updates screen on a phone listing a schedule change",
      },
      {
        src: "/work/retreat-staff.webp",
        alt: "Staff assignments screen on a phone",
      },
    ],
  },
  {
    id: "fitness",
    title: "Fitness studio",
    made: "Website, member app, team app and iPhone app",
    body: "Members pick their mat, log weights and meals, and share progress. Coaches see who came and what they lifted. The front desk handles check-in, the timetable and staff shifts.",
    note: "The studio name is changed and the members are made up.",
    desktop: {
      src: "/work/studio-team.webp",
      alt: "Coach view of a class with each member's mat, heaviest lift and total weight",
    },
    phones: [
      {
        src: "/work/studio-iphone.webp",
        alt: "iPhone app screen for choosing a mat in a heated class",
      },
      {
        src: "/work/studio-today.webp",
        alt: "Member home screen on a phone asking for weights and food after class",
      },
      {
        src: "/work/studio-wall.webp",
        alt: "Community wall on a phone with a member's post",
      },
    ],
  },
];

const EXAMPLES: {
  id: string;
  title: string;
  body: string;
  desktop: Shot;
  phone: Shot;
}[] = [
  {
    id: "barbershops",
    title: "Barbershops",
    body: "Clients book a barber in a few taps. The shop sees every chair, adds walk-ins and runs offers on the screen by the waiting area.",
    desktop: {
      src: "/work/barber-desk.webp",
      alt: "Example barbershop schedule with four barbers and a walk-in waiting",
    },
    phone: {
      src: "/work/barber-phone.webp",
      alt: "Example barbershop booking screen on a phone",
    },
  },
  {
    id: "coaches",
    title: "Online and personal coaches",
    body: "Clients follow lessons, tick off the plan and send a weekly check-in. The coach sees who is on plan and who is waiting for a reply.",
    desktop: {
      src: "/work/coach-desk.webp",
      alt: "Example coaching dashboard listing clients, their program and week",
    },
    phone: {
      src: "/work/coach-phone.webp",
      alt: "Example client app with today's lesson and to-do list",
    },
  },
  {
    id: "construction",
    title: "Construction",
    body: "The office schedules crews, trucks and equipment for the week, and everyone gets their start time and job site on their phone. Truck inspections, daily reports and signed time and materials tickets come back from the field the same day.",
    desktop: {
      src: "/work/build-desk.webp",
      alt: "Example weekly crew schedule for a builder, with jobs, start times and where each piece of equipment is",
    },
    phone: {
      src: "/work/build-today.webp",
      alt: "Example crew app with today's start time, job site map and crew",
    },
  },
  {
    id: "home-services",
    title: "Home services",
    body: "Every job moves from estimate to scheduled to paid on one board. The customer sees when the technician arrives and what will be done, and gets a text if the time changes.",
    desktop: {
      src: "/work/home-desk.webp",
      alt: "Example home services job board with estimates sent, scheduled, today and invoiced",
    },
    phone: {
      src: "/work/home-phone.webp",
      alt: "Example home services app showing a technician on the way",
    },
  },
];

const SHOP_SCREENS: Shot[] = [
  { src: "/work/barber-menu.webp", alt: "Example shop screen: service menu" },
  { src: "/work/barber-offer.webp", alt: "Example shop screen: two cuts, one price offer" },
  { src: "/work/barber-hire.webp", alt: "Example shop screen: hiring barbers" },
];

const FIELD_SCREENS: { shot: Shot; title: string; body: string }[] = [
  {
    shot: {
      src: "/work/build-inspect.webp",
      alt: "Example truck inspection checklist with one item that needs repair",
    },
    title: "Truck inspections",
    body: "Drivers check the truck before the trip and send problems to the shop with a photo.",
  },
  {
    shot: {
      src: "/work/build-report.webp",
      alt: "Example daily report with work done, photos, delays and a signature",
    },
    title: "Daily reports",
    body: "The foreman sends hours, photos and delays before leaving the site.",
  },
];

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="pb-16 pt-32 sm:pb-20 sm:pt-40">
          <div className="container-x">
            <p className="eyebrow mb-6">Work · {BUSINESS.legalName}</p>
            <h1 className="h-section max-w-5xl text-4xl sm:text-6xl lg:text-7xl">
              Apps and marketing, built by one team.
            </h1>
            <p className="mt-8 max-w-prose2 text-lg text-ink/70">
              We build the app that runs the business and the marketing that
              brings people to it, for founders and small and medium businesses.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="/#contact" className="btn-primary">
                Ask for a quote
              </a>
              <a href="#industries" className="btn-ghost">
                Find your industry
              </a>
            </div>
          </div>
        </section>

        {BUILDS.map((b, i) => (
          <section
            key={b.id}
            id={b.id}
            className={`${i % 2 ? "" : "panel-mute"} py-20 sm:py-28`}
          >
            <div className="container-x">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-14">
                <div>
                  <h2 className="h-section text-3xl sm:text-5xl">{b.title}</h2>
                  <p className="mt-4 font-semibold">{b.made}</p>
                </div>
                <div>
                  <p className="text-lg leading-relaxed text-ink/75">
                    {b.body}
                  </p>
                  <p className="mt-3 text-sm text-ink/60">{b.note}</p>
                </div>
              </div>
              <div className="mt-12">
                <Desktop {...b.desktop} />
              </div>
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
                {b.phones.map((p) => (
                  <Phone key={p.src} {...p} />
                ))}
              </div>
            </div>
          </section>
        ))}

        <section id="industries" className="py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-3xl sm:text-5xl">
              What it could look like for your business
            </h2>
            <p className="mt-5 max-w-prose2 text-ink/70">
              These are example designs, not client results. The people,
              bookings and offers in them are made up.
            </p>
            <div className="mt-16 space-y-24">
              {EXAMPLES.map((e) => (
                <article key={e.id} id={e.id}>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {e.title}
                  </h3>
                  <p className="mt-3 max-w-prose2 leading-relaxed text-ink/70">
                    {e.body}
                  </p>
                  <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_230px]">
                    <Desktop {...e.desktop} />
                    <Phone {...e.phone} />
                  </div>
                  {e.id === "construction" && (
                    <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
                      {FIELD_SCREENS.map((f) => (
                        <div key={f.title}>
                          <Phone {...f.shot} />
                          <h4 className="mt-6 text-center text-lg font-bold">
                            {f.title}
                          </h4>
                          <p className="mx-auto mt-1 max-w-xs text-center text-ink/70">
                            {f.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {e.id === "barbershops" && (
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {SHOP_SCREENS.map((s) => (
                        <Image
                          key={s.src}
                          src={s.src}
                          alt={s.alt}
                          width={1200}
                          height={675}
                          sizes="(min-width: 640px) 33vw, 100vw"
                          className="w-full rounded-xl border border-ink/10"
                        />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="marketing" className="panel-mute py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-3xl sm:text-5xl">
              What we can take on
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
              {PILLARS.map((m) => (
                <div key={m.title}>
                  <h3 className="text-xl font-bold tracking-tight">
                    {m.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{m.body}</p>
                </div>
              ))}
            </div>
            <a href="/#contact" className="btn-primary mt-12">
              Tell us what you need
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
