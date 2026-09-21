"use client";

import { useState } from "react";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  return (
    <div className="relative">
      <div className="rounded-3xl border border-ink/10 bg-paper p-10 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.35)] sm:p-14">
        <p className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          “{t.quote}”
        </p>
        <div className="mt-8 flex items-center justify-between gap-6">
          <div>
            <p className="text-base font-semibold">{t.name}</p>
            <p className="text-sm text-ink/60">{t.title}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous testimonial"
              onClick={() =>
                setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition hover:border-ink"
            >
              ←
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => setI((p) => (p + 1) % TESTIMONIALS.length)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition hover:border-ink"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Show testimonial ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${
              i === idx ? "w-8 bg-ink" : "w-4 bg-ink/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
