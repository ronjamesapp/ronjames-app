import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { Look } from "@/components/learn/look";
import { LearnSingle } from "@/components/learn/board";
import { CARDS, findCard } from "@/lib/learn/cards";
import { topicName } from "@/lib/learn/rules";

type Props = { params: Promise<{ card: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CARDS.map((c) => ({ card: c.key }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = findCard((await params).card);
  if (!c) return {};
  const title = c.ask ?? c.line, description = c.ask ? "Guess first, then see the answer and its source." : c.sub, url = `/learn-something/${c.key}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function CardPage({ params }: Props) {
  const c = findCard((await params).card);
  if (!c) notFound();
  return (
    <Look>
      <Nav />
      <main className="ln ln-single container-x">
        <Link href="/learn-something" className="ln-back">All cards</Link>
        <h1 className="sr-only">{topicName(c.topic)}: {c.ask ?? c.line}</h1>
        <LearnSingle key={c.key} id={c.key} />
      </main>
      <Footer />
    </Look>
  );
}
