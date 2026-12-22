import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { ADDRESS_LINE, BUSINESS } from "@/lib/business";

export default function Policy({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <Nav />
      <main id="top" className="container-x pt-32 pb-24 sm:pt-40">
        <h1 className="h-section text-4xl sm:text-6xl">{title}</h1>
        <p className="mt-5 text-sm text-ink/60">
          {BUSINESS.legalName} · Last updated {updated}
        </p>
        <div className="mt-12 max-w-prose2 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold tracking-tight">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 leading-relaxed text-ink/75">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-bold tracking-tight">Contact us</h2>
            <p className="mt-3 leading-relaxed text-ink/75">
              {BUSINESS.legalName}, {ADDRESS_LINE}
              <br />
              <a href={`mailto:${BUSINESS.email}`} className="underline">
                {BUSINESS.email}
              </a>{" "}
              ·{" "}
              <a href={BUSINESS.phoneHref} className="underline">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
