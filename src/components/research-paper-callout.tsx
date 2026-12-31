type ResearchPaperCalloutProps = { pdfUrl?: string };

export function ResearchPaperCallout({ pdfUrl }: ResearchPaperCalloutProps) {
  if (!pdfUrl) return null;

  return (
    <aside className="mt-8 border-l-2 border-accent bg-[color-mix(in_srgb,var(--accent)_5%,transparent)] px-5 py-5 sm:px-7">
      <p className="text-xs font-semibold tracking-[0.14em] uppercase">Publication file</p>
      <p className="mt-2 text-sm leading-6 text-muted">A downloadable copy is available for this research item.</p>
      <a href={pdfUrl} download className="mt-4 inline-block text-sm font-semibold underline underline-offset-4 hover:text-accent">Download PDF →</a>
    </aside>
  );
}
