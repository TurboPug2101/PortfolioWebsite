import { FEATURED } from '@/lib/timeline';
import Photo from './Photo';

export default function FeaturedProject() {
  return (
    <section
      id="projects"
      aria-label="Featured projects"
      className="bg-oat border-t border-b border-rule"
    >
      {FEATURED.map((project, i) => (
        <article
          key={project.id}
          className={`px-6 md:px-20 py-16 md:py-24 ${i > 0 ? 'border-t border-rule' : ''}`}
        >
          <p className="label-mono text-ink-dim mb-10">FEATURED · {project.number}</p>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-start">
            <Photo alt={project.imageAlt} height={300} />
            <div>
              <h3
                className="serif italic text-ink"
                style={{ fontSize: 'clamp(26px, 4vw, 36px)', lineHeight: 1.2, letterSpacing: '-0.01em' }}
              >
                {project.headline}
              </h3>
              <p
                className="text-ink mt-6 max-w-[560px]"
                style={{ fontSize: 15, lineHeight: 1.6 }}
              >
                {project.body}
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
