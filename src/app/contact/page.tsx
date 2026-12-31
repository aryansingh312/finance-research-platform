import type { Metadata } from "next";
import { LinkedInLink } from "@/components/linkedin-link";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Contact", description: "Contact Aryan Singh about finance research, business analysis, and writing." };

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 sm:px-10">
      <PageIntro eyebrow="Contact" title="Start a conversation." description="I welcome conversations about finance, independent research, and opportunities to learn from thoughtful investors and operators." />
      <section className="max-w-3xl py-12 sm:py-16">
        <div className="border-t border-line py-7">
          <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Contact details</h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 leading-7">
            <dt>Email</dt>
            <dd><a className="text-muted hover:text-accent" href="mailto:aryanoff17@gmail.com">aryanoff17@gmail.com</a></dd>
            <dt>LinkedIn</dt>
            <dd><LinkedInLink label="Aryan Singh" /></dd>
          </dl>
        </div>
        <div className="border-t border-line py-7">
          <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Best fit</h2>
          <p className="mt-4 text-base leading-7 text-muted">Research discussions, academic questions, mentorship, networking, internships, and feedback on finance writing.</p>
        </div>
      </section>
    </main>
  );
}
