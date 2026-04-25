export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="border-b border-rule px-6 md:px-20 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 md:gap-16 items-start">
        <div>
          <p className="serif italic text-[15px] text-ink-dim mb-8 flex items-center gap-3">
            <span
              aria-hidden
              className="inline-block w-[10px] h-[10px] bg-terracotta"
            />
            <span>currently — LLMOps at Tredence</span>
          </p>
          <h1
            className="font-sans font-semibold text-ink leading-[0.95]"
            style={{ fontSize: 'clamp(40px, 8vw, 64px)', letterSpacing: '-0.035em' }}
          >
            Ishank Rajpal
          </h1>
          <p
            className="serif text-ink mt-8 max-w-[560px]"
            style={{ fontSize: 'clamp(18px, 2.4vw, 24px)', lineHeight: 1.4 }}
          >
            Data engineer with a strong pull toward <em>AI systems</em> — building
            evaluation pipelines, agentic workflows, and the un-glamorous plumbing
            that makes them trustworthy.
          </p>
        </div>
        <div className="md:justify-self-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photos/candid-2026.jpg"
            alt="Ishank Rajpal"
            width={240}
            height={300}
            className="block border border-ink object-cover"
            style={{ width: 240, height: 300 }}
          />
        </div>
      </div>
    </section>
  );
}
