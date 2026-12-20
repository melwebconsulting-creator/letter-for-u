export function HeaderNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/12 bg-midnight-950/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-wide text-parchment-50 transition-colors hover:text-gold-300 truncate max-w-[230px] sm:max-w-none whitespace-nowrap shrink-0 sm:text-[1.28rem]"
        >
          A little something for you, Ireneo!
        </a>

        <nav
          aria-label="Sections"
          className="hidden items-center gap-8 text-sm text-parchment-200/80 md:flex"
        >
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
          >
            Ireneo
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
          >
            Gallery
          </a>
          <a
            href="#surprises"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
          >
            Surprises
          </a>
          <a
            href="#new-year"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
          >
            New Year 2027
          </a>
        </nav>

        <a
          href="#envelope"
          className="whitespace-nowrap shrink-0 text-xs font-medium tracking-wide text-gold-300 transition-colors hover:text-gold-200 md:hidden"
        >
          Open Letter
        </a>
      </div>
    </header>
  );
}
