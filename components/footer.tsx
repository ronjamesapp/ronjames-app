export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/10 bg-paper py-12">
      <div className="container-x grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-black tracking-tightish">
            Ron James
          </p>
          <p className="mt-3 text-sm text-ink/60">
            AI-driven growth marketing &amp; AIOS architect.
            <br />
            San Diego, CA · PST
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Sections
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#systems" className="hover:underline">Systems</a></li>
            <li><a href="#lab" className="hover:underline">The Lab</a></li>
            <li><a href="#founder" className="hover:underline">Founder</a></li>
            <li><a href="#audit" className="hover:underline">Audit</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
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
        <p>© {year} Ron James. All rights reserved.</p>
        <p>Engineered marketing systems · Built on Next.js</p>
      </div>
    </footer>
  );
}
