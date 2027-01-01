import Image from "next/image";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Desktop, Phone } from "@/components/device";
import Testimonials from "@/components/testimonials";
import ContactForm from "@/components/contact-form";
import NewsWall from "@/components/news-wall";
import Booking from "@/components/booking";
import { BUSINESS, PILLARS, SOFTWARE_SERVICES } from "@/lib/business";
import {
  COMPETENCIES,
  ROLES,
  LAB_POSTS,
  HEADSHOT_URL,
} from "@/lib/content";

const WORK_TILES = [
  { href: "/work#barbershops", label: "Barbershops", src: "/work/barber-phone.webp" },
  { href: "/work#fitness", label: "Fitness studios", src: "/work/studio-iphone.webp" },
  { href: "/work#coaches", label: "Online and personal coaches", src: "/work/coach-phone.webp" },
  { href: "/work#construction", label: "Construction and home services", src: "/work/build-today.webp" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section
          id="top"
          className="relative pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
        >
          <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6">Founded by Ron James · San Diego</p>
              <h1 className="h-display text-[15vw] sm:text-[10vw] lg:text-[6.5rem] xl:text-[7.5rem]">
                Ronzo <br />
                Marketing <br />
                Group
              </h1>
              <p className="mt-8 max-w-xl text-2xl font-bold leading-tight tracking-tight text-ink/85 sm:text-3xl">
                The AI-native marketing group that also builds your software.
              </p>
              <p className="mt-6 max-w-prose2 text-lg text-ink/70">
                We grow brands and small and medium businesses through brand,
                growth and performance marketing. Then we build the custom apps
                and AI systems that help operations keep up.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="/work" className="btn-primary">
                  See the work
                </a>
                <a href="/software" className="btn-ghost">
                  Custom software
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-ink/5">
                <Image
                  src={HEADSHOT_URL}
                  alt="Ron James, founder of Ronzo Marketing Group"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* PILLARS */}
        <section id="services" className="panel-mute py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-4xl sm:text-5xl">
              Marketing brings the demand. Operations lets you scale it.
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((s) => (
                <article key={s.title} className="rounded-2xl bg-paper p-7">
                  <h3 className="text-2xl font-bold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SOFTWARE */}
        <section id="software" className="panel-dark py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-4xl text-paper sm:text-5xl">
              Custom software and AI we design, build and support.
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <Image
                  src="/work/build-desk.webp"
                  alt="Example weekly crew schedule for a builder, with jobs, start times and equipment"
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="w-full rounded-2xl"
                />
                <p className="mt-3 text-sm text-paper/60">
                  Example design with a made-up company.
                </p>
              </div>
              <div className="space-y-6 lg:col-span-5">
                {SOFTWARE_SERVICES.map((s) => (
                  <div key={s.title}>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-paper/75">
                      {s.body}
                    </p>
                  </div>
                ))}
                <a href="/software" className="btn-on-dark">
                  How it works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-4xl sm:text-5xl">
              See it in your industry.
            </h2>
            <p className="mt-5 max-w-prose2 text-ink/70">
              Retreat Haus is shown with sample data. The
              barbershop, coaching and home services screens are example
              designs.
            </p>
            <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_250px]">
              <Desktop
                src="/work/retreat-dashboard.webp"
                alt="Retreat Haus organizer dashboard, shown with sample data"
              />
              <Phone
                src="/work/retreat-itinerary.webp"
                alt="Retreat Haus guest itinerary on a phone, shown with sample data"
              />
            </div>
            <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
              {WORK_TILES.map((w) => (
                <li key={w.href}>
                  <a href={w.href} className="block">
                    <Phone src={w.src} alt="" />
                    <span className="mt-4 block text-center font-semibold">
                      {w.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="/work" className="btn-primary mt-12">
              See all the work
            </a>
          </div>
        </section>

        {/* NEWS */}
        <section id="news" className="panel-mute py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section max-w-4xl text-4xl sm:text-5xl">
              Your business, as a feed your team wants to open.
            </h2>
            <p className="mb-10 mt-5 max-w-prose2 text-lg text-ink/80">
              News is part of the apps we build. It looks like a social wall,
              made from your company’s own records. Each person sees only their
              own work, and every post says why it’s there. Ask Z, the
              assistant, under any post, and the answer names its source.
            </p>
            <NewsWall />
          </div>
        </section>

        {/* QUOTE */}
        <section className="border-y border-ink/10 bg-white py-14 sm:py-20">
          <div className="container-x">
            <blockquote className="mx-auto max-w-4xl text-center">
              <p className="font-display text-2xl font-bold italic leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                “Marketing isn’t just about algorithms; it’s about designing
                systems where data insight drives innovation and technology
                amplifies human strategy.”
              </p>
            </blockquote>
          </div>
        </section>

        {/* STRATEGY INTRO */}
        <section id="strategy" className="py-20 sm:py-28">
          <div className="container-x">
            <p className="eyebrow mb-6">The Method</p>
            <h2 className="h-section text-4xl sm:text-6xl lg:text-7xl">
              From go-to-market to lifecycle, I design AI-powered marketing
              strategy that aligns creativity, analytics, and human judgment.
            </h2>
          </div>
        </section>

        {/* CALLOUT PANEL — black */}
        <section className="panel-dark py-20 sm:py-28">
          <div className="container-x grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/60">
                From Ron’s marketing career
              </p>
              <h3 className="mt-4 h-section text-3xl sm:text-4xl">
                Turning data into direction — and direction into measurable
                revenue.
              </h3>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 gap-10 sm:grid-cols-3">
              {[
                { stat: "$54.8M", label: "Revenue delivered through omnichannel orchestration" },
                { stat: "30%", label: "ROI improvement via cross-functional alignment" },
                { stat: "82%", label: "Forecasting accuracy with predictive models" },
              ].map((s) => (
                <div key={s.stat}>
                  <p className="font-display text-5xl font-black tracking-tighter2">
                    {s.stat}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/70">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPETENCIES GRID */}
        <section id="competencies" className="py-20 sm:py-28">
          <div className="container-x">
            <div className="mb-14 max-w-3xl">
              <p className="eyebrow mb-4">Competencies</p>
              <h2 className="h-section text-4xl sm:text-5xl">
                Seven disciplines, one operating model.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {COMPETENCIES.map((c) => (
                <article key={c.number} className="card-competency">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-4xl font-black tracking-tighter2 text-ink/15">
                      {c.number}
                    </span>
                    <h3 className="text-xl font-bold leading-tight tracking-tight">
                      {c.title}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                    {c.tagline}
                  </p>
                  <div className="space-y-3 text-sm leading-relaxed text-ink/75">
                    <p>
                      <span className="font-semibold text-ink">{c.howLabel}: </span>
                      {c.how}
                    </p>
                    <p>
                      <span className="font-semibold text-ink">Why It Matters: </span>
                      {c.why}
                    </p>
                    <p>
                      <span className="font-semibold text-ink">The Impact: </span>
                      {c.impact}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FOUNDER NARRATIVE */}
        <section id="founder" className="panel-mute py-20 sm:py-28">
          <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">The Founder</p>
              <h2 className="h-section text-4xl sm:text-5xl">
                I built software to fix my own marketing. Now I build it for
                other owners.
              </h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80 lg:col-span-7">
              <p>
                I’m Ron James. I come from marketing, and I started using
                software to solve my own marketing problems.
              </p>
              <p>
                Then I learned to build it. I’m self-taught, and what began as
                tools for my own work became apps for clients: founders and
                small and medium businesses.
              </p>
              <p>
                {BUSINESS.legalName} is where both sides meet. We do the
                marketing that brings people in and build the software and AI
                that help the business handle the growth.
              </p>
              <a href="/work" className="btn-primary">
                See the work
              </a>
            </div>
          </div>
        </section>

        {/* SYSTEMS / ROLE-SPECIFIC DEEP DIVES */}
        <section id="systems" className="panel-dark py-20 sm:py-28">
          <div className="container-x">
            <div className="mb-14 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/60">
                Systems
              </p>
              <h2 className="mt-4 h-section text-4xl text-paper sm:text-5xl">
                Marketing leadership unleashed: competencies, achievements,
                MarTech arsenal.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ROLES.map((r) => (
                <article key={r.title} className="card-role">
                  <h3 className="font-display text-2xl font-black tracking-tightish text-paper sm:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-base font-medium italic text-paper/70">
                    {r.tagline}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-paper/80">
                    {r.summary}
                  </p>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">
                      Core Competencies
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-paper/80 sm:grid-cols-2">
                      {r.competencies.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-paper/40" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/55">
                      MarTech Arsenal
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-paper/75">
                      {r.martech}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="proof" className="py-20 sm:py-28">
          <div className="container-x">
            <div className="mb-14 max-w-3xl">
              <p className="eyebrow mb-4">Proof</p>
              <h2 className="h-section text-4xl sm:text-5xl">
                What partners say.
              </h2>
            </div>
            <Testimonials />
          </div>
        </section>

        {/* LAB / INSIGHTS */}
        <section id="lab" className="panel-mute py-20 sm:py-28">
          <div className="container-x">
            <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow mb-4">The Lab</p>
                <h2 className="h-section text-4xl sm:text-5xl">
                  Frameworks, field notes, and the work in public.
                </h2>
              </div>
              <a href="#audit" className="btn-ghost">
                Get the AI Audit →
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {LAB_POSTS.map((p) => (
                <article
                  key={p.title}
                  className="group flex h-full flex-col rounded-2xl bg-paper p-7 transition hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {p.category}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {p.excerpt}
                  </p>
                  <p className="mt-6 text-xs text-ink/50">
                    Ron James · {p.readTime}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* AUDIT / BOOKING */}
        <section id="audit" className="py-20 sm:py-28">
          <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">Audit</p>
              <h2 className="h-section text-4xl sm:text-5xl">
                Optimize every marketing dollar.
              </h2>
              <p className="mt-6 max-w-prose2 text-lg text-ink/70">
                Whether it’s a quick diagnostic or a deep working session, the
                first conversation is always free. Pick a slot, walk away with
                something actionable.
              </p>
              <p className="mt-10 text-sm text-ink/55">
                San Diego, California · PST · 310.748.8758
              </p>
            </div>
            <div className="lg:col-span-7">
              <Booking />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="panel-dark py-20 sm:py-28">
          <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/60">
                Contact
              </p>
              <h2 className="mt-4 h-section text-4xl text-paper sm:text-5xl">
                Tell us what you need built, supported or grown.
              </h2>
              <p className="mt-6 max-w-prose2 text-lg text-paper/70">
                Drop a note. I read everything that comes through the form.
              </p>
              <div className="mt-10 space-y-2 text-sm text-paper/70">
                <p>
                  <span className="text-paper">Email · </span>
                  <a
                    href="mailto:rj@ronjames.app"
                    className="underline-offset-4 hover:underline"
                  >
                    rj@ronjames.app
                  </a>
                </p>
                <p>
                  <span className="text-paper">Phone · </span>310.748.8758
                </p>
                <p>
                  <span className="text-paper">Business · </span>
                  {BUSINESS.legalName}
                </p>
                <p>
                  <span className="text-paper">Address · </span>
                  {BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region}{" "}
                  {BUSINESS.postalCode}
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
