export default function TopBar() {
  return (
    <header className="border-b border-rule">
      <div className="flex items-center justify-between px-6 md:px-20 py-5">
        <a href="#top" className="label-mono-11 text-ink">
          ISHANKRAJPAL.IN
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6 md:gap-8">
          <a href="#about" className="label-mono-11 text-ink hover:text-terracotta">
            ABOUT
          </a>
          <a href="#work" className="label-mono-11 text-ink hover:text-terracotta">
            WORK
          </a>
          <a href="#projects" className="label-mono-11 text-ink hover:text-terracotta">
            PROJECTS
          </a>
          <a
            href="/resume.pdf"
            className="label-mono-11 text-ink hover:text-terracotta"
            download
          >
            RESUME ↓
          </a>
        </nav>
      </div>
    </header>
  );
}
