import type { Metadata } from "next";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { LearnBoard } from "@/components/learn/board";
import { Look } from "@/components/learn/look";

const title = "It’s Not What You Think";
const description = "One short card a day for business owners: myths, terms, market sizes, money and marketing ideas. Guess first, then see the source.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/learn-something" }, openGraph: { title, description, url: "/learn-something" } };

export default function LearnPage() {
  return (
    <Look>
      <Nav />
      <main className="ln container-x">
        <div className="ln-head">
          <h1 className="h-display">It’s Not What You Think</h1>
          <p>One short card a day for people who run a business. Guess first, then see where the answer comes from.</p>
        </div>
        <LearnBoard />
      </main>
      <Footer />
    </Look>
  );
}
