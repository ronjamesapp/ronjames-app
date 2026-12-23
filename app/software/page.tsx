import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Phone } from "@/components/device";
import { ADDRESS_LINE, BUSINESS, SOFTWARE_SERVICES } from "@/lib/business";

export const metadata: Metadata = {
  title: "Custom Software and Support",
  description:
    "Ronzo Marketing Group Inc designs, builds, hosts and supports custom web and iPhone apps for field and operations teams. San Diego, CA.",
  alternates: { canonical: "/software" },
};

const SCREENS = [
  {
    src: "/work/build-desk.webp",
    alt: "Example weekly crew schedule for a builder, with jobs, start times and where each piece of equipment is",
    title: "Schedule crews and equipment",
    body: "The whole week on one board. Crews get their start time, job site and notes by text and in the iPhone app.",
  },
  {
    src: "/work/build-job.webp",
    alt: "Example time and materials ticket with labor, equipment, materials and a customer signature",
    title: "Get time and materials signed on site",
    body: "Labor, equipment and materials go on one ticket. The customer signs it, and it goes to accounting.",
  },
  {
    src: "/work/home-desk.webp",
    alt: "Example home services job board with estimates sent, scheduled, today and invoiced",
    title: "Follow a job from estimate to paid",
    body: "Estimates, today's visits and invoices on one board, with a text to the customer when a time changes.",
  },
];

const PHONES = [
  {
    src: "/work/build-today.webp",
    alt: "Example crew app with today's start time, job site map and crew",
    title: "Today's job",
    body: "Start time, directions, notes and who is on the crew.",
  },
  {
    src: "/work/build-inspect.webp",
    alt: "Example truck inspection checklist with one item that needs repair",
    title: "Truck inspections",
    body: "Problems go to the shop with a photo before the truck leaves.",
  },
  {
    src: "/work/build-report.webp",
    alt: "Example daily report with work done, photos, delays and a signature",
    title: "Daily reports",
    body: "Hours, photos and delays, signed and sent from the site.",
  },
];

const STEPS = [
  {
    title: "Scope and quote",
    body: "We agree on what the software needs to do. You get a written quote in US dollars before any work starts.",
  },
  {
    title: "Build and review",
    body: "You review working versions as they are built. Everything is delivered online, on the schedule in your quote. Nothing is shipped.",
  },
  {
    title: "Launch and support",
    body: "After launch, a monthly or annual plan covers hosting, maintenance and support. What is included is listed on your invoice.",
  },
];

export default function SoftwarePage() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="container-x">
            <p className="eyebrow mb-6">Software · {BUSINESS.legalName}</p>
            <h1 className="h-section max-w-5xl text-4xl sm:text-6xl lg:text-7xl">
              Custom software for teams that work in the field.
            </h1>
            <p className="mt-8 max-w-prose2 text-lg text-ink/70">
              We design, build, host and support web and iPhone apps that
              replace paper forms, spreadsheets and group texts.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="/#contact" className="btn-primary">
                Ask for a quote
              </a>
              <a href="#screens" className="btn-ghost">
                See the software
              </a>
            </div>
          </div>
        </section>

        <section className="panel-mute py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section text-3xl sm:text-5xl">What we sell</h2>
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SOFTWARE_SERVICES.map((s) => (
                <article key={s.title} className="rounded-2xl bg-paper p-7">
                  <h3 className="text-xl font-bold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="screens" className="py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section text-3xl sm:text-5xl">
              What it can look like
            </h2>
            <p className="mt-5 max-w-prose2 text-ink/70">
              These are example designs. The companies, people and jobs shown
              are made up.
            </p>
            <div className="mt-14 space-y-20">
              {SCREENS.map((s) => (
                <figure key={s.src}>
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1280px) 1184px, 100vw"
                    className="w-full rounded-2xl border border-ink/10"
                  />
                  <figcaption className="mt-6 max-w-prose2">
                    <h3 className="text-2xl font-bold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink/70">{s.body}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <h3 className="mt-20 text-2xl font-bold tracking-tight sm:text-3xl">
              On the crew&apos;s iPhone
            </h3>
            <div className="mt-10 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
              {PHONES.map((f) => (
                <div key={f.src} className="text-center">
                  <Phone src={f.src} alt={f.alt} />
                  <h4 className="mt-6 text-lg font-bold">{f.title}</h4>
                  <p className="mx-auto mt-1 max-w-xs text-ink/70">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel-dark py-20 sm:py-28">
          <div className="container-x">
            <h2 className="h-section text-3xl sm:text-5xl">
              How it works and how you pay
            </h2>
            <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <h3 className="text-xl font-bold">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-paper/75">{s.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-12 max-w-prose2 text-paper/75">
              {BUSINESS.legalName} invoices in US dollars (USD). Questions about
              an invoice or your service? Email{" "}
              <a href={`mailto:${BUSINESS.email}`} className="underline">
                {BUSINESS.email}
              </a>{" "}
              or call{" "}
              <a href={BUSINESS.phoneHref} className="underline">
                {BUSINESS.phoneDisplay}
              </a>
              . Our office is at {ADDRESS_LINE}.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
