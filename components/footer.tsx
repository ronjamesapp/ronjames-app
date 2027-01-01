import { BUSINESS } from "@/lib/business";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/10 bg-paper py-12">
      <div className="container-x grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-black tracking-tightish">
            Ronzo Marketing Group
          </p>
          <p className="mt-3 text-sm text-ink/60">
            AI-native marketing, custom software and support by{" "}
            {BUSINESS.legalName}.
            <br />
            {BUSINESS.street}
            <br />
            {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Sections
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="/work" className="hover:underline">Work</a></li>
            <li><a href="/software" className="hover:underline">Software</a></li>
            <li><a href="/learn-something" className="hover:underline">It’s Not What You Think</a></li>
            <li><a href="/#services" className="hover:underline">Services</a></li>
            <li><a href="/#lab" className="hover:underline">The Lab</a></li>
            <li><a href="/#founder" className="hover:underline">Founder</a></li>
            <li><a href="/#audit" className="hover:underline">Audit</a></li>
            <li><a href="/#contact" className="hover:underline">Contact</a></li>
            <li><a href="/privacy" className="hover:underline">Privacy policy</a></li>
            <li><a href="/refunds" className="hover:underline">Refunds and cancellation</a></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Direct
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="mailto:rj@ronjames.app" className="hover:underline">
                rj@ronjames.app
              </a>
            </li>
            <li>
              <a href="tel:+13107488758" className="hover:underline">
                310.748.8758
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ronjames/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-12 flex flex-col items-start justify-between gap-2 border-t border-ink/10 pt-6 text-xs text-ink/50 sm:flex-row sm:items-center">
        <p>© {year} {BUSINESS.legalName}. All rights reserved.</p>
        <p>Ron James is the founder of {BUSINESS.legalName}</p>
      </div>
    </footer>
  );
}
