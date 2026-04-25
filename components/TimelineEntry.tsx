'use client';

import { useEffect, useRef } from 'react';
import { KIND_LABEL, type TimelineEntry as TEntry } from '@/lib/timeline';

type Props = {
  entry: TEntry;
  isFirst?: boolean;
  isLast?: boolean;
};

export default function TimelineEntry({ entry, isFirst, isLast }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.setAttribute('data-revealed', 'true');
            obs.unobserve(el);
          }
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const yearLabel = entry.year;
  const quarterLabel = entry.quarter ? `Q${entry.quarter}` : null;
  const isFuture = entry.future;
  const isNow = entry.nowFocus;
  const isBig = entry.big;

  const datetime = entry.quarter
    ? `${entry.year}-${String((entry.quarter - 1) * 3 + 1).padStart(2, '0')}`
    : `${entry.year}`;

  return (
    <div
      ref={ref}
      data-entry-id={entry.id}
      data-active="false"
      data-future={isFuture ? 'true' : 'false'}
      className="fade-up grid grid-cols-[80px_32px_1fr] md:grid-cols-[120px_32px_1fr] gap-x-3 md:gap-x-6 relative"
    >
      {/* Year/quarter column */}
      <div className="pt-1">
        <time
          dateTime={datetime}
          className={`serif italic text-[14px] tnum ${isFuture ? 'text-ink-faint' : 'text-ink-dim'}`}
        >
          <span>{yearLabel}</span>
          {quarterLabel && (
            <>
              <span className="text-ink-faint"> · </span>
              <span className="text-ink-faint">{quarterLabel}</span>
            </>
          )}
        </time>
      </div>

      {/* Spine rail */}
      <div className="relative w-[32px] h-full" aria-hidden>
        {/* vertical line */}
        <span
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0"
          style={{
            width: 1,
            borderLeft: isFuture ? '1px dashed var(--rule)' : '1px solid var(--rule)',
            top: isFirst ? '14px' : 0,
            bottom: isLast ? 'auto' : 0,
            height: isLast ? '14px' : 'auto',
          }}
        />
        {/* node */}
        <span
          data-node
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 8,
            width: 11,
            height: 11,
            transform: 'translateX(-50%)',
            background: isNow ? 'var(--terracotta)' : isFuture ? 'transparent' : 'var(--ink)',
            border: isFuture ? '1px dashed var(--ink-dim)' : 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Content */}
      <div className={`pb-10 md:pb-12 ${isBig ? 'pt-0' : 'pt-0'}`}>
        <p
          className={`label-mono mb-2 ${isFuture ? 'text-ink-faint' : isNow ? 'text-terracotta' : 'text-ink-dim'}`}
        >
          {KIND_LABEL[entry.kind]}
        </p>
        <h3
          className={`font-sans font-semibold ${isFuture ? 'text-ink-dim' : 'text-ink'}`}
          style={{ fontSize: isBig ? 22 : 16, lineHeight: 1.25, letterSpacing: '-0.01em' }}
        >
          {entry.title}
        </h3>
        {entry.body && (
          <p
            className={`mt-3 ${isFuture ? 'text-ink-faint' : 'text-ink-dim'}`}
            style={{ fontSize: 14, lineHeight: 1.55, maxWidth: 560 }}
          >
            {entry.body}
          </p>
        )}
      </div>
    </div>
  );
}
