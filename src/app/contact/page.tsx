import { PageIntro } from "@/components/page-intro";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 sm:px-10">
      <PageIntro
        eyebrow="Contact"
        title="Start a conversation."
        description="I welcome conversations about finance, independent research, undergraduate study, and opportunities to learn from thoughtful investors and operators."
      />
      <section className="max-w-3xl py-12 sm:py-16">
        <div className="border-t border-line py-7">
          <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Contact details</h2>
          <ul className="mt-4 text-base leading-7">
            <li>
              <a className="inline-block py-2 underline underline-offset-4" href="mailto:aryanoff17@gmail.com">
                aryanoff17@gmail.com
              </a>
            </li>
            <li>
              <a className="inline-block py-2 underline underline-offset-4" href="https://www.linkedin.com/in/aryan-singh-311371378/">
                Connect with me on LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div className="border-t border-line py-7">
          <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Best fit</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            Research discussions, academic questions, mentorship, networking, internships, and feedback on finance writing.
          </p>
        </div>
      </section>
    </main>
  );
}
