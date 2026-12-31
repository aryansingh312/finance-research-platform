export function LinkedInLink({ label = "LinkedIn" }: { label?: string }) {
  return (
    <a
      href="https://www.linkedin.com/in/aryan-singh-311371378/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-muted hover:text-accent"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
        <rect width="16" height="16" rx="2" />
        <path fill="var(--canvas)" d="M3 6h2v7H3zm1-3a1.2 1.2 0 1 1 0 2.4A1.2 1.2 0 0 1 4 3zm3 3h2v1c.6-.8 1.3-1.2 2.2-1.2 1.8 0 2.8 1.2 2.8 3.3V13h-2V9.4c0-1.2-.4-1.7-1.3-1.7S9 8.4 9 9.5V13H7z" />
      </svg>
      {label}
    </a>
  );
}
