import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Research Library", description: "Company research, finance knowledge, and investment frameworks." };

const collections = [{ href: "/library/companies", title: "Company Research", description: "Business models, financial analysis, and investment theses for selected global companies." }, { href: "/library/knowledge", title: "Finance Knowledge Base", description: "Clear, practical explanations of the concepts behind business and investment analysis." }, { href: "/library/frameworks", title: "Investment Frameworks", description: "Original mental models for assessing industries, business quality, and competitive advantage." }];

export default function LibraryPage() { return <main className="mx-auto max-w-6xl px-6 sm:px-10"><PageIntro eyebrow="Reference collection" title="Research library" description="A growing body of company analysis, finance concepts, and reusable investment frameworks." /><section className="grid divide-y divide-line py-8 md:grid-cols-3 md:divide-x md:divide-y-0">{collections.map((collection, index) => <Link key={collection.href} href={collection.href} className={`group py-8 transition-colors hover:text-accent md:py-3 ${index === 0 ? "md:pr-7" : "md:px-7"} ${index === collections.length - 1 ? "md:pr-0" : ""}`}><p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">0{index + 1}</p><h2 className="mt-3 font-display text-2xl leading-tight tracking-[-0.025em]">{collection.title}</h2><p className="mt-3 text-sm leading-6 text-muted group-hover:text-inherit">{collection.description}</p><p className="mt-5 text-sm font-semibold">Explore &rarr;</p></Link>)}</section></main>; }
