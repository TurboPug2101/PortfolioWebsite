export default function Footer() {
  return (
    <footer className="px-6 md:px-20 py-10 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <p className="serif italic text-ink-dim" style={{ fontSize: 14 }}>
          made carefully · bengaluru, IN
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 md:gap-8">
          <a
            href="mailto:ishankrajpal2807@gmail.com"
            className="label-mono-11 text-ink link-underline"
          >
            EMAIL
          </a>
          <a
            href="https://github.com/TurboPug2101"
            target="_blank"
            rel="noreferrer noopener"
            className="label-mono-11 text-ink link-underline"
          >
            GITHUB
          </a>
          <a
            href="https://www.linkedin.com/in/ishank-rajpal/"
            target="_blank"
            rel="noreferrer noopener"
            className="label-mono-11 text-ink link-underline"
          >
            LINKEDIN
          </a>
          <a
            href="/resume.pdf"
            download
            className="label-mono-11 text-ink link-underline"
          >
            RESUME ↓
          </a>
        </nav>
      </div>
    </footer>
  );
}
