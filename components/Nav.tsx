import ThemeToggle from "@/components/ThemeToggle";

/** `base` prefixes in-page anchors, e.g. "/" so links work from other routes. */
export default function Nav({ base = "" }: { base?: string }) {
  return (
    <nav className="nav" id="nav">
      <div className="wrap nav-inner">
        <a className="brand" href={`${base}#top`}>
          <img className="logo-img" src="/flostudios-logo.svg" alt="" />
          FloStudios
        </a>
        <div className="nav-links" id="navLinks">
          <a href={`${base}#top`}>Home</a>
          <a href={`${base}#work`}>Work</a>
          <a href={`${base}#services`}>Services</a>
          <a href={`${base}#podcast`}>Podcast</a>
          <a href={`${base}#contact`}>Contact</a>
        </div>
        <div className="nav-right">
          <ThemeToggle />
          <a className="btn btn-dark" href={`${base}#contact`}>
            Let&apos;s Talk
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </a>
          <button className="nav-toggle" id="navToggle" aria-label="Menu" aria-controls="navLinks" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
