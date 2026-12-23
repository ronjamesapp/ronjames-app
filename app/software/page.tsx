import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { ADDRESS_LINE, BUSINESS, SOFTWARE_SERVICES } from "@/lib/business";

export const metadata: Metadata = {
  title: "Custom Software and Support",
  description:
    "Ronzo Marketing Group Inc designs, builds, hosts and supports custom web and iPhone apps for field and operations teams. San Diego, CA.",
  alternates: { canonical: "/software" },
};

const SCREENS = [
  {
    src: "/work/barber-desk.webp",
    alt: "Example barbershop schedule with four barbers and a walk-in waiting",
    title: "See the whole day at once",
    body: "Every booking, person and walk-in on one schedule, updated as the day changes.",
  },
  {
    src: "/work/coach-desk.webp",
    alt: "Example coaching dashboard listing clients, their program and week",
    title: "Know who needs you",
    body: "Clients, programs, check-ins and messages in one list, so nobody waits for a reply.",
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
              These are example designs. The people and bookings shown are made
              up.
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
